package com.payflow.payment.client;

import com.payflow.payment.dto.ApiResponse;
import com.payflow.payment.dto.NotificationRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class NotificationServiceClientFallback implements NotificationServiceClient {

    @Override
    public ApiResponse<Void> sendNotification(NotificationRequest request) {
        // Non-critical – log and continue. In production queue to a dead-letter topic.
        log.warn("Notification Service unavailable. Notification not sent to {}", request.getRecipientEmail());
        return ApiResponse.error("Notification Service unavailable");
    }
}
