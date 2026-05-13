package com.payflow.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

/** Response DTO returned after a successful wallet top-up. */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AddMoneyResponse {

    private UUID transactionId;
    private UUID userId;
    private BigDecimal amountAdded;
    private BigDecimal newBalance;
    private String currency;
    private String status;
    private String description;
    private LocalDateTime timestamp;
}
