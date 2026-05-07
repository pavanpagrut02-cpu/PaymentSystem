package com.payflow.user.service.impl;

import com.payflow.user.dto.*;
import com.payflow.user.entity.User;
import com.payflow.user.entity.Wallet;
import com.payflow.user.exception.InsufficientBalanceException;
import com.payflow.user.exception.UserNotFoundException;
import com.payflow.user.repository.UserRepository;
import com.payflow.user.repository.WalletRepository;
import com.payflow.user.security.JwtUtil;
import com.payflow.user.security.UserDetailsServiceImpl;
import com.payflow.user.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final WalletRepository walletRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UserDetailsServiceImpl userDetailsService;

    @Override
    @Transactional
    public UserProfileDto register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already registered: " + request.getEmail());
        }
        if (userRepository.existsByPhone(request.getPhone())) {
            throw new IllegalArgumentException("Phone number already registered: " + request.getPhone());
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();

        user = userRepository.save(user);
        log.info("Registered new user: {}", user.getEmail());

        // Create wallet for new user
        Wallet wallet = Wallet.builder()
                .user(user)
                .balance(BigDecimal.ZERO)
                .currency("INR")
                .build();
        wallet = walletRepository.save(wallet);

        return toProfileDto(user, wallet);
    }

    @Override
    public LoginResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        UserDetails userDetails = userDetailsService.loadUserByUsername(request.getEmail());

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        String token = jwtUtil.generateToken(userDetails, user.getId().toString());

        log.info("User logged in: {}", request.getEmail());

        return LoginResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .expiresIn(86400000L)
                .email(user.getEmail())
                .name(user.getName())
                .role(user.getRole().name())
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public UserProfileDto getProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found: " + email));
        Wallet wallet = walletRepository.findByUserId(user.getId())
                .orElseThrow(() -> new UserNotFoundException("Wallet not found for user: " + email));
        return toProfileDto(user, wallet);
    }

    @Override
    @Transactional(readOnly = true)
    public UserProfileDto getProfileById(UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found: " + userId));
        Wallet wallet = walletRepository.findByUserId(userId)
                .orElseThrow(() -> new UserNotFoundException("Wallet not found for user: " + userId));
        return toProfileDto(user, wallet);
    }

    @Override
    @Transactional(readOnly = true)
    public WalletDto getWallet(UUID userId) {
        Wallet wallet = walletRepository.findByUserId(userId)
                .orElseThrow(() -> new UserNotFoundException("Wallet not found for user: " + userId));
        return toWalletDto(wallet);
    }

    @Override
    @Transactional
    public WalletDto creditWallet(UUID userId, BigDecimal amount) {
        Wallet wallet = walletRepository.findByUserIdForUpdate(userId)
                .orElseThrow(() -> new UserNotFoundException("Wallet not found for user: " + userId));
        wallet.setBalance(wallet.getBalance().add(amount));
        wallet = walletRepository.save(wallet);
        log.info("Credited {} to wallet of user {}", amount, userId);
        return toWalletDto(wallet);
    }

    @Override
    @Transactional
    public WalletDto debitWallet(UUID userId, BigDecimal amount) {
        Wallet wallet = walletRepository.findByUserIdForUpdate(userId)
                .orElseThrow(() -> new UserNotFoundException("Wallet not found for user: " + userId));
        if (wallet.getBalance().compareTo(amount) < 0) {
            throw new InsufficientBalanceException(
                    "Insufficient balance. Available: " + wallet.getBalance() + ", Required: " + amount);
        }
        wallet.setBalance(wallet.getBalance().subtract(amount));
        wallet = walletRepository.save(wallet);
        log.info("Debited {} from wallet of user {}", amount, userId);
        return toWalletDto(wallet);
    }

    // ── Mappers ───────────────────────────────────────────────────────────────

    private UserProfileDto toProfileDto(User user, Wallet wallet) {
        return UserProfileDto.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .role(user.getRole().name())
                .wallet(toWalletDto(wallet))
                .createdAt(user.getCreatedAt())
                .build();
    }

    private WalletDto toWalletDto(Wallet wallet) {
        return WalletDto.builder()
                .id(wallet.getId())
                .userId(wallet.getUser().getId())
                .balance(wallet.getBalance())
                .currency(wallet.getCurrency())
                .build();
    }
}
