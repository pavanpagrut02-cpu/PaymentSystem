package com.payflow.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PaymentResponse {

    private UUID transactionId;
    private UUID senderId;
    private UUID receiverId;
    private String receiverName;
    private BigDecimal amount;
    private String currency;
    private String status;
    private String description;
    private LocalDateTime timestamp;
}
