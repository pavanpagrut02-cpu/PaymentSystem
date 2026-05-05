package com.payflow.payment.client;

import com.payflow.payment.dto.ApiResponse;
import com.payflow.payment.dto.UserDto;
import com.payflow.payment.dto.WalletDto;
import com.payflow.payment.dto.WalletUpdateRequest;
import com.payflow.payment.exception.ServiceUnavailableException;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class UserServiceClientFallback implements UserServiceClient {

    @Override
    public ApiResponse<UserDto> getUserById(UUID userId) {
        throw new ServiceUnavailableException("User Service is currently unavailable. Cannot fetch user " + userId);
    }

    @Override
    public ApiResponse<WalletDto> getWallet(UUID userId) {
        throw new ServiceUnavailableException("User Service is currently unavailable. Cannot fetch wallet for " + userId);
    }

    @Override
    public ApiResponse<WalletDto> debitWallet(WalletUpdateRequest request) {
        throw new ServiceUnavailableException("User Service is currently unavailable. Cannot debit wallet.");
    }

    @Override
    public ApiResponse<WalletDto> creditWallet(WalletUpdateRequest request) {
        throw new ServiceUnavailableException("User Service is currently unavailable. Cannot credit wallet.");
    }
}
