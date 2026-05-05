package com.payflow.notification.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NotificationRequest {

    @NotBlank(message = "Recipient email is required")
    @Email(message = "Invalid recipient email")
    private String recipientEmail;

    @NotBlank(message = "Recipient name is required")
    private String recipientName;

    /** PAYMENT_SUCCESS | PAYMENT_FAILED */
    @NotBlank(message = "Notification type is required")
    private String type;

    private BigDecimal amount;
    private UUID transactionId;
    private String senderName;
    private String receiverName;
}
