package com.payflow.payment.service.impl;

import com.payflow.payment.client.EmailServiceClient;
import com.payflow.payment.client.NotificationServiceClient;
import com.payflow.payment.client.TransactionServiceClient;
import com.payflow.payment.client.UserServiceClient;
import com.payflow.payment.dto.*;
import com.payflow.payment.exception.PaymentException;
import com.payflow.payment.service.PaymentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final UserServiceClient userServiceClient;
    private final TransactionServiceClient transactionServiceClient;
    private final NotificationServiceClient notificationServiceClient;
    private final EmailServiceClient emailServiceClient;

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
        WalletDto senderWallet = null;
        try {
            ApiResponse<WalletDto> debitResponse = userServiceClient.debitWallet(WalletUpdateRequest.builder()
                    .userId(senderId)
                    .amount(request.getAmount())
                    .build());
            senderWallet = (debitResponse != null && debitResponse.getData() != null)
                    ? debitResponse.getData() : null;
        } catch (Exception ex) {
            log.error("Failed to debit sender wallet: {}", ex.getMessage());
            recordTransaction(senderId, request.getReceiverId(), request, "FAILED");
            sendNotification(sender, receiver, request, null, "PAYMENT_FAILED");
            sendTransactionEmail(sender, receiver, request, null, "FAILED", null, null);
            throw new PaymentException("Payment failed: " + ex.getMessage());
        }

        // 3. Credit receiver's wallet
        WalletDto receiverWallet = null;
        try {
            ApiResponse<WalletDto> creditResponse = userServiceClient.creditWallet(WalletUpdateRequest.builder()
                    .userId(request.getReceiverId())
                    .amount(request.getAmount())
                    .build());
            receiverWallet = (creditResponse != null && creditResponse.getData() != null)
                    ? creditResponse.getData() : null;
        } catch (Exception ex) {
            // Compensate: reverse the debit
            log.error("Failed to credit receiver. Reversing debit for sender={}", senderId);
            userServiceClient.creditWallet(WalletUpdateRequest.builder()
                    .userId(senderId)
                    .amount(request.getAmount())
                    .build());
            recordTransaction(senderId, request.getReceiverId(), request, "FAILED");
            sendNotification(sender, receiver, request, null, "PAYMENT_FAILED");
            sendTransactionEmail(sender, receiver, request, null, "FAILED", null, null);
            throw new PaymentException("Payment failed during credit. Debit reversed.");
        }

        // 4. Record the transaction
        TransactionResponse txn = recordTransaction(senderId, request.getReceiverId(), request, "SUCCESS");

        // 5. Send notifications (non-critical – failures are swallowed by fallback)
        sendNotification(sender, receiver, request, txn != null ? txn.getId() : null, "PAYMENT_SUCCESS");

        // 6. Send rich transaction emails via email-service
        sendTransactionEmail(sender, receiver, request, txn,
                "SUCCESS",
                senderWallet != null ? senderWallet.getBalance() : null,
                receiverWallet != null ? receiverWallet.getBalance() : null);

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

    @Override
    public AddMoneyResponse addMoney(UUID userId, AddMoneyRequest request) {
        log.info("Adding money to wallet: userId={}, amount={}", userId, request.getAmount());

        // 1. Fetch user details
        UserDto user = getUserOrThrow(userId);

        // 2. Credit the user's wallet
        ApiResponse<WalletDto> walletResponse;
        try {
            walletResponse = userServiceClient.creditWallet(WalletUpdateRequest.builder()
                    .userId(userId)
                    .amount(request.getAmount())
                    .build());
        } catch (Exception ex) {
            log.error("Failed to credit wallet for userId={}: {}", userId, ex.getMessage());
            throw new PaymentException("Failed to add money: " + ex.getMessage());
        }

        BigDecimal newBalance = (walletResponse != null && walletResponse.getData() != null)
                ? walletResponse.getData().getBalance()
                : null;

        // 3. Record the transaction
        TransactionResponse txn = recordAddMoneyTransaction(userId, request);

        // 4. Send notification (non-critical)
        try {
            notificationServiceClient.sendNotification(NotificationRequest.builder()
                    .recipientEmail(user.getEmail())
                    .recipientName(user.getName())
                    .type("WALLET_TOPUP")
                    .amount(request.getAmount())
                    .transactionId(txn != null ? txn.getId() : null)
                    .senderName(user.getName())
                    .receiverName(user.getName())
                    .build());
        } catch (Exception ex) {
            log.warn("Notification dispatch failed (non-fatal): {}", ex.getMessage());
        }

        // 5. Send rich email via email-service (non-critical)
        try {
            emailServiceClient.sendTransactionEmail(
                    TransactionEmailRequest.builder()
                            .transactionId(txn != null ? txn.getId() : null)
                            .referenceId(txn != null ? txn.getReferenceId() : null)
                            .type("TOP_UP")
                            .status("SUCCESS")
                            .amount(request.getAmount())
                            .currency("INR")
                            .description(request.getDescription() != null
                                    ? request.getDescription() : "Wallet Top-Up")
                            .senderEmail(user.getEmail())
                            .senderName(user.getName())
                            .senderBalanceAfter(newBalance)
                            .receiverEmail(user.getEmail())
                            .receiverName(user.getName())
                            .receiverBalanceAfter(newBalance)
                            .build());
        } catch (Exception ex) {
            log.warn("Email dispatch failed (non-fatal): {}", ex.getMessage());
        }

        log.info("Money added successfully: userId={}, amount={}", userId, request.getAmount());

        return AddMoneyResponse.builder()
                .transactionId(txn != null ? txn.getId() : null)
                .userId(userId)
                .amountAdded(request.getAmount())
                .newBalance(newBalance)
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
            UserDto sender   = getUserOrThrow(senderId);
            UserDto receiver = getUserOrThrow(receiverId);
            ApiResponse<TransactionResponse> response = transactionServiceClient.createTransaction(
                    TransactionRequest.builder()
                            .senderId(senderId)
                            .receiverId(receiverId)
                            .amount(request.getAmount())
                            .description(request.getDescription())
                            .type("SEND")
                            .status(status)
                            .senderName(sender.getName())
                            .receiverName(receiver.getName())
                            .build());
            return (response != null && response.isSuccess()) ? response.getData() : null;
        } catch (Exception ex) {
            log.warn("Could not record transaction (non-fatal): {}", ex.getMessage());
            return null;
        }
    }

    private TransactionResponse recordAddMoneyTransaction(UUID userId, AddMoneyRequest request) {
        try {
            UserDto user = getUserOrThrow(userId);
            ApiResponse<TransactionResponse> response = transactionServiceClient.createTransaction(
                    TransactionRequest.builder()
                            .senderId(userId)
                            .receiverId(userId)
                            .amount(request.getAmount())
                            .description(request.getDescription() != null ? request.getDescription() : "Wallet top-up")
                            .type("TOPUP")
                            .status("SUCCESS")
                            .senderName(user.getName())
                            .receiverName(user.getName())
                            .build());
            return (response != null && response.isSuccess()) ? response.getData() : null;
        } catch (Exception ex) {
            log.warn("Could not record add-money transaction (non-fatal): {}", ex.getMessage());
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

    /**
     * Dispatches a rich HTML transaction email via email-service.
     * Non-critical – failures are logged and swallowed.
     */
    private void sendTransactionEmail(UserDto sender, UserDto receiver,
                                       PaymentRequest request, TransactionResponse txn,
                                       String status,
                                       java.math.BigDecimal senderBalanceAfter,
                                       java.math.BigDecimal receiverBalanceAfter) {
        try {
            emailServiceClient.sendTransactionEmail(
                    TransactionEmailRequest.builder()
                            .transactionId(txn != null ? txn.getId() : null)
                            .referenceId(txn != null ? txn.getReferenceId() : null)
                            .type("SEND")
                            .status(status)
                            .amount(request.getAmount())
                            .currency("INR")
                            .description(request.getDescription())
                            .senderEmail(sender.getEmail())
                            .senderName(sender.getName())
                            .senderBalanceAfter(senderBalanceAfter)
                            .receiverEmail(receiver.getEmail())
                            .receiverName(receiver.getName())
                            .receiverBalanceAfter(receiverBalanceAfter)
                            .build());
        } catch (Exception ex) {
            log.warn("Email dispatch failed (non-fatal): {}", ex.getMessage());
        }
    }
}
