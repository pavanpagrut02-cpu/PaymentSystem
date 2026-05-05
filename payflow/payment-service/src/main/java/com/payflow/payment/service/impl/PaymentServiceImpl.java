package com.payflow.payment.service.impl;

import com.payflow.payment.client.NotificationServiceClient;
import com.payflow.payment.client.TransactionServiceClient;
import com.payflow.payment.client.UserServiceClient;
import com.payflow.payment.dto.*;
import com.payflow.payment.exception.PaymentException;
import com.payflow.payment.service.PaymentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final UserServiceClient userServiceClient;
    private final TransactionServiceClient transactionServiceClient;
    private final NotificationServiceClient notificationServiceClient;

    @Override
    public PaymentResponse sendPayment(UUID senderId, PaymentRequest request) {
        log.info("Processing payment: sender={}, receiver={}, amount={}",
                senderId, request.getReceiverId(), request.getAmount());

        // 1. Fetch sender and receiver details
        UserDto sender   = getUserOrThrow(senderId);
        UserDto receiver = getUserOrThrow(request.getReceiverId());

        if (senderId.equals(request.getReceiverId())) {
            throw new PaymentException("Sender and receiver cannot be the same user");
        }

        // 2. Debit sender's wallet (user-service performs the balance check)
        try {
            userServiceClient.debitWallet(WalletUpdateRequest.builder()
                    .userId(senderId)
                    .amount(request.getAmount())
                    .build());
        } catch (Exception ex) {
            log.error("Failed to debit sender wallet: {}", ex.getMessage());
            recordTransaction(senderId, request.getReceiverId(), request, "FAILED");
            sendNotification(sender, receiver, request, null, "PAYMENT_FAILED");
            throw new PaymentException("Payment failed: " + ex.getMessage());
        }

        // 3. Credit receiver's wallet
        try {
            userServiceClient.creditWallet(WalletUpdateRequest.builder()
                    .userId(request.getReceiverId())
                    .amount(request.getAmount())
                    .build());
        } catch (Exception ex) {
            // Compensate: reverse the debit
            log.error("Failed to credit receiver. Reversing debit for sender={}", senderId);
            userServiceClient.creditWallet(WalletUpdateRequest.builder()
                    .userId(senderId)
                    .amount(request.getAmount())
                    .build());
            recordTransaction(senderId, request.getReceiverId(), request, "FAILED");
            sendNotification(sender, receiver, request, null, "PAYMENT_FAILED");
            throw new PaymentException("Payment failed during credit. Debit reversed.");
        }

        // 4. Record the transaction
        TransactionResponse txn = recordTransaction(senderId, request.getReceiverId(), request, "SUCCESS");

        // 5. Send notifications (non-critical – failures are swallowed by fallback)
        sendNotification(sender, receiver, request, txn != null ? txn.getId() : null, "PAYMENT_SUCCESS");

        log.info("Payment successful: transactionId={}", txn != null ? txn.getId() : "N/A");

        return PaymentResponse.builder()
                .transactionId(txn != null ? txn.getId() : null)
                .senderId(senderId)
                .receiverId(request.getReceiverId())
                .receiverName(receiver.getName())
                .amount(request.getAmount())
                .currency("INR")
                .status("SUCCESS")
                .description(request.getDescription())
                .timestamp(LocalDateTime.now())
                .build();
    }

    // ── Private helpers ────────────────────────────────────────────────────────

    private UserDto getUserOrThrow(UUID userId) {
        ApiResponse<UserDto> response = userServiceClient.getUserById(userId);
        if (response == null || !response.isSuccess() || response.getData() == null) {
            throw new PaymentException("User not found: " + userId);
        }
        return response.getData();
    }

    private TransactionResponse recordTransaction(UUID senderId, UUID receiverId,
                                                   PaymentRequest request, String status) {
        try {
            ApiResponse<TransactionResponse> response = transactionServiceClient.createTransaction(
                    TransactionRequest.builder()
                            .senderId(senderId)
                            .receiverId(receiverId)
                            .amount(request.getAmount())
                            .description(request.getDescription())
                            .type("SEND")
                            .status(status)
                            .build());
            return (response != null && response.isSuccess()) ? response.getData() : null;
        } catch (Exception ex) {
            log.warn("Could not record transaction (non-fatal): {}", ex.getMessage());
            return null;
        }
    }

    private void sendNotification(UserDto sender, UserDto receiver,
                                   PaymentRequest request, UUID transactionId, String type) {
        try {
            // Notify sender
            notificationServiceClient.sendNotification(NotificationRequest.builder()
                    .recipientEmail(sender.getEmail())
                    .recipientName(sender.getName())
                    .type(type)
                    .amount(request.getAmount())
                    .transactionId(transactionId)
                    .senderName(sender.getName())
                    .receiverName(receiver.getName())
                    .build());
            // Notify receiver
            notificationServiceClient.sendNotification(NotificationRequest.builder()
                    .recipientEmail(receiver.getEmail())
                    .recipientName(receiver.getName())
                    .type(type)
                    .amount(request.getAmount())
                    .transactionId(transactionId)
                    .senderName(sender.getName())
                    .receiverName(receiver.getName())
                    .build());
        } catch (Exception ex) {
            log.warn("Notification dispatch failed (non-fatal): {}", ex.getMessage());
        }
    }
}
