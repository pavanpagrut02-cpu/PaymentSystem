package com.payflow.payment.client;

import com.payflow.payment.dto.ApiResponse;
import com.payflow.payment.dto.TransactionEmailRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class EmailServiceClientFallback implements EmailServiceClient {

    @Override
    public ApiResponse<Void> sendTransactionEmail(TransactionEmailRequest request) {
        log.warn("Email Service unavailable – transaction email not sent for txnId={}",
                request.getTransactionId());
        return ApiResponse.error("Email Service unavailable");
    }
}
