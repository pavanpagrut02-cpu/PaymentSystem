package com.payflow.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

/** Response DTO returned by transaction-service. */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TransactionResponse {

    private UUID id;
    private UUID referenceId;
    private UUID senderId;
    private UUID receiverId;
    private BigDecimal amount;
    private String status;
    private String type;
    private String description;
    private LocalDateTime createdAt;
}
