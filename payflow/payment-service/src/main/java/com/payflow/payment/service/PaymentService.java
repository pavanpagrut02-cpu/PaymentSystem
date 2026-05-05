package com.payflow.payment.service;

import com.payflow.payment.dto.PaymentRequest;
import com.payflow.payment.dto.PaymentResponse;

import java.util.UUID;

public interface PaymentService {

    PaymentResponse sendPayment(UUID senderId, PaymentRequest request);
}
