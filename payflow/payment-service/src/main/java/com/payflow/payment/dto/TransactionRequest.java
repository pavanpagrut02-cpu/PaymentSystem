package com.payflow.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.UUID;

/** Request DTO sent to transaction-service to record a transaction. */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TransactionRequest {

    private UUID senderId;
    private UUID receiverId;
    private BigDecimal amount;
    private String description;
    private String type;   // SEND | RECEIVE | REFUND
    private String status; // SUCCESS | FAILED | PENDING
    private String senderName;
    private String receiverName;
}
