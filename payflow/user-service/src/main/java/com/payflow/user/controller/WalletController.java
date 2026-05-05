package com.payflow.user.controller;

import com.payflow.user.dto.ApiResponse;
import com.payflow.user.dto.WalletDto;
import com.payflow.user.dto.WalletUpdateRequest;
import com.payflow.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

/**
 * Internal controller for service-to-service wallet operations.
 * These endpoints are NOT exposed via the API Gateway.
 * TODO: Secure with mutual TLS or a shared internal API key in production.
 */
@RestController
@RequestMapping("/api/internal/wallet")
@RequiredArgsConstructor
@Tag(name = "Wallet (Internal)", description = "Internal wallet operations for service-to-service calls")
public class WalletController {

    private final UserService userService;

    @GetMapping("/{userId}")
    @Operation(summary = "Get wallet by user ID")
    public ResponseEntity<ApiResponse<WalletDto>> getWallet(@PathVariable UUID userId) {
        WalletDto wallet = userService.getWallet(userId);
        return ResponseEntity.ok(ApiResponse.success("Wallet retrieved", wallet));
    }

    @PostMapping("/credit")
    @Operation(summary = "Credit (add) funds to a wallet")
    public ResponseEntity<ApiResponse<WalletDto>> credit(
            @Valid @RequestBody WalletUpdateRequest request) {
        WalletDto wallet = userService.creditWallet(request.getUserId(), request.getAmount());
        return ResponseEntity.ok(ApiResponse.success("Wallet credited successfully", wallet));
    }

    @PostMapping("/debit")
    @Operation(summary = "Debit (deduct) funds from a wallet")
    public ResponseEntity<ApiResponse<WalletDto>> debit(
            @Valid @RequestBody WalletUpdateRequest request) {
        WalletDto wallet = userService.debitWallet(request.getUserId(), request.getAmount());
        return ResponseEntity.ok(ApiResponse.success("Wallet debited successfully", wallet));
    }
}
