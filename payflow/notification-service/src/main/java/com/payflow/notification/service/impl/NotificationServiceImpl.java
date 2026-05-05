package com.payflow.notification.service.impl;

import com.payflow.notification.dto.NotificationRequest;
import com.payflow.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:no-reply@payflow.com}")
    private String fromEmail;

    @Override
    public void sendNotification(NotificationRequest request) {
        log.info("Sending {} notification to {}", request.getType(), request.getRecipientEmail());

        String subject = buildSubject(request);
        String body    = buildBody(request);

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(request.getRecipientEmail());
            message.setSubject(subject);
            message.setText(body);
            mailSender.send(message);
            log.info("Notification sent successfully to {}", request.getRecipientEmail());
        } catch (MailException ex) {
            // Non-critical – log and continue
            log.error("Failed to send email to {}: {}", request.getRecipientEmail(), ex.getMessage());
        }
    }

    // ── Template builders ─────────────────────────────────────────────────────

    private String buildSubject(NotificationRequest request) {
        return switch (request.getType()) {
            case "PAYMENT_SUCCESS" -> "PayFlow – Payment Successful ✓";
            case "PAYMENT_FAILED"  -> "PayFlow – Payment Failed ✗";
            default                -> "PayFlow – Notification";
        };
    }

    private String buildBody(NotificationRequest request) {
        return switch (request.getType()) {
            case "PAYMENT_SUCCESS" -> """
                    Dear %s,

                    Your payment has been processed successfully.

                    Transaction Details:
                    ───────────────────────────────
                    Amount      : ₹%s
                    Sender      : %s
                    Receiver    : %s
                    Transaction : %s
                    ───────────────────────────────

                    Thank you for using PayFlow!

                    Regards,
                    The PayFlow Team
                    """.formatted(
                    request.getRecipientName(),
                    request.getAmount(),
                    request.getSenderName(),
                    request.getReceiverName(),
                    request.getTransactionId() != null ? request.getTransactionId() : "N/A");

            case "PAYMENT_FAILED" -> """
                    Dear %s,

                    Unfortunately your payment of ₹%s could not be processed.
                    If any amount was deducted it will be refunded within 2-3 business days.

                    Transaction Ref : %s

                    Please try again or contact support at support@payflow.com.

                    Regards,
                    The PayFlow Team
                    """.formatted(
                    request.getRecipientName(),
                    request.getAmount(),
                    request.getTransactionId() != null ? request.getTransactionId() : "N/A");

            default -> "Dear " + request.getRecipientName() + ",\n\nYou have a new notification from PayFlow.";
        };
    }
}
