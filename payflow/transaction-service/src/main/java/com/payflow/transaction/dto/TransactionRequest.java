package com.payflow.transaction.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
public class TransactionRequest {

    @NotNull(message = "Sender ID is required")
    private UUID senderId;

    @NotNull(message = "Receiver ID is required")
    private UUID receiverId;

    @NotNull(message = "Amount is required")
    @DecimalMin(value = "0.01", message = "Amount must be positive")
    private BigDecimal amount;

    private String description;

    @NotBlank(message = "Transaction type is required")
    private String type;    // SEND | RECEIVE | REFUND | TOP_UP

    @NotBlank(message = "Transaction status is required")
    private String status;  // SUCCESS | FAILED | PENDING

    private UUID referenceId;

    private String senderName;
    private String receiverName;
}
