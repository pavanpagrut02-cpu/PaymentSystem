package com.payflow.notification.service;

import com.payflow.notification.dto.NotificationRequest;

public interface NotificationService {

    void sendNotification(NotificationRequest request);
}
