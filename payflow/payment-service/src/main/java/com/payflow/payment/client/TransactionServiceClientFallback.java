package com.payflow.payment.client;

import com.payflow.payment.dto.ApiResponse;
import com.payflow.payment.dto.TransactionRequest;
import com.payflow.payment.dto.TransactionResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class TransactionServiceClientFallback implements TransactionServiceClient {

    @Override
    public ApiResponse<TransactionResponse> createTransaction(TransactionRequest request) {
        log.error("Transaction Service unavailable. Could not record transaction for sender={}", request.getSenderId());
        // Return a partial response – the payment may have been processed but not recorded.
        // In production this should trigger a compensating saga / dead-letter queue.
        return ApiResponse.error("Transaction Service unavailable. Transaction may not be recorded.");
    }
}
