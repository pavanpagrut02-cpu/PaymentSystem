package com.payflow.payment.client;

import com.payflow.payment.dto.ApiResponse;
import com.payflow.payment.dto.UserDto;
import com.payflow.payment.dto.WalletDto;
import com.payflow.payment.dto.WalletUpdateRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@FeignClient(name = "user-service", fallback = UserServiceClientFallback.class)
public interface UserServiceClient {

    @GetMapping("/api/users/{userId}")
    ApiResponse<UserDto> getUserById(@PathVariable UUID userId);

    @GetMapping("/api/internal/wallet/{userId}")
    ApiResponse<WalletDto> getWallet(@PathVariable UUID userId);

    @PostMapping("/api/internal/wallet/debit")
    ApiResponse<WalletDto> debitWallet(@RequestBody WalletUpdateRequest request);

    @PostMapping("/api/internal/wallet/credit")
    ApiResponse<WalletDto> creditWallet(@RequestBody WalletUpdateRequest request);
}
