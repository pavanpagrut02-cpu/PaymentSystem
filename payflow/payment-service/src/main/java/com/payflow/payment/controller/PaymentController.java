package com.payflow.payment.controller;

import com.payflow.payment.dto.AddMoneyRequest;
import com.payflow.payment.dto.AddMoneyResponse;
import com.payflow.payment.dto.ApiResponse;
import com.payflow.payment.dto.PaymentRequest;
import com.payflow.payment.dto.PaymentResponse;
import com.payflow.payment.service.PaymentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/payment")
@RequiredArgsConstructor
@Tag(name = "Payment", description = "Send and receive money")
@SecurityRequirement(name = "bearerAuth")
public class PaymentController {

    private final PaymentService paymentService;

    /**
     * Send money to another user.
     * The authenticated user's ID is passed via the X-User-Id header set by the gateway.
     */
    @PostMapping("/send")
    @Operation(summary = "Send money to another user via their user ID")
    public ResponseEntity<ApiResponse<PaymentResponse>> send(
            @RequestHeader("X-User-Id") UUID senderId,
            @Valid @RequestBody PaymentRequest request) {
        PaymentResponse response = paymentService.sendPayment(senderId, request);
        return ResponseEntity.ok(ApiResponse.success("Payment processed successfully", response));
    }

    /**
     * Add money to the authenticated user's own wallet (top-up).
     */
    @PostMapping("/add-money")
    @Operation(summary = "Add money to the logged-in user's wallet")
    public ResponseEntity<ApiResponse<AddMoneyResponse>> addMoney(
            @RequestHeader("X-User-Id") UUID userId,
            @Valid @RequestBody AddMoneyRequest request) {
        AddMoneyResponse response = paymentService.addMoney(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Money added to wallet successfully", response));
    }
}
