package com.payflow.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.UUID;

/** Notification payload sent to notification-service. */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NotificationRequest {

    private String recipientEmail;
    private String recipientName;
    private String type;         // PAYMENT_SUCCESS | PAYMENT_FAILED
    private BigDecimal amount;
    private UUID transactionId;
    private String senderName;
    private String receiverName;
}
