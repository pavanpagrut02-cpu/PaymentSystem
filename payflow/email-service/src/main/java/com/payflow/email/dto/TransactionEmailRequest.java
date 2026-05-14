package com.payflow.email.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Full transaction context required to render a rich email
 * for both sender and receiver.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TransactionEmailRequest {

    @NotNull(message = "Transaction ID is required")
    private UUID transactionId;

    private UUID referenceId;

    /**
     * SEND | RECEIVE | REFUND | TOP_UP
     */
    @NotBlank(message = "Transaction type is required")
    private String type;

    /**
     * SUCCESS | FAILED | PENDING | REFUNDED
     */
    @NotBlank(message = "Transaction status is required")
    private String status;

    @NotNull(message = "Amount is required")
    @DecimalMin(value = "0.01", message = "Amount must be positive")
    private BigDecimal amount;

    @Builder.Default
    private String currency = "INR";

    private String description;

    // ── Sender ──────────────────────────────────────────────────────────────

    @NotBlank(message = "Sender email is required")
    @Email(message = "Invalid sender email")
    private String senderEmail;

    @NotBlank(message = "Sender name is required")
    private String senderName;

    /** Sender's wallet balance AFTER the transaction */
    private BigDecimal senderBalanceAfter;

    // ── Receiver ────────────────────────────────────────────────────────────

    @NotBlank(message = "Receiver email is required")
    @Email(message = "Invalid receiver email")
    private String receiverEmail;

    @NotBlank(message = "Receiver name is required")
    private String receiverName;

    /** Receiver's wallet balance AFTER the transaction */
    private BigDecimal receiverBalanceAfter;

    // ── Timing ──────────────────────────────────────────────────────────────

    @Builder.Default
    private LocalDateTime transactionDate = LocalDateTime.now();
}
