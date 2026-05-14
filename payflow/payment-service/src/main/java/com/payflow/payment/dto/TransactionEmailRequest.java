package com.payflow.payment.dto;

import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Mirrors com.payflow.email.dto.TransactionEmailRequest.
 * Sent to email-service after every transaction.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TransactionEmailRequest {

    private UUID transactionId;
    private UUID referenceId;

    /** SEND | RECEIVE | REFUND | TOP_UP */
    private String type;

    /** SUCCESS | FAILED | PENDING | REFUNDED */
    private String status;

    private BigDecimal amount;

    @Builder.Default
    private String currency = "INR";

    private String description;

    // ── Sender ──────────────────────────────────────────────────────────────
    private String senderEmail;
    private String senderName;
    /** Sender wallet balance AFTER the transaction. */
    private BigDecimal senderBalanceAfter;

    // ── Receiver ────────────────────────────────────────────────────────────
    private String receiverEmail;
    private String receiverName;
    /** Receiver wallet balance AFTER the transaction. */
    private BigDecimal receiverBalanceAfter;

    @Builder.Default
    private LocalDateTime transactionDate = LocalDateTime.now();
}
