package com.payflow.payment.service;

import com.payflow.payment.dto.AddMoneyRequest;
import com.payflow.payment.dto.AddMoneyResponse;
import com.payflow.payment.dto.PaymentRequest;
import com.payflow.payment.dto.PaymentResponse;

import java.util.UUID;

public interface PaymentService {

    PaymentResponse sendPayment(UUID senderId, PaymentRequest request);

    AddMoneyResponse addMoney(UUID userId, AddMoneyRequest request);
}
