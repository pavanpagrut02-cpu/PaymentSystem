package com.payflow.user.service;

import com.payflow.user.dto.*;

import java.math.BigDecimal;
import java.util.UUID;

public interface UserService {

    UserProfileDto register(RegisterRequest request);

    LoginResponse login(LoginRequest request);

    UserProfileDto getProfile(String email);

    UserProfileDto getProfileById(UUID userId);

    WalletDto getWallet(UUID userId);

    WalletDto creditWallet(UUID userId, BigDecimal amount);

    WalletDto debitWallet(UUID userId, BigDecimal amount);
}
