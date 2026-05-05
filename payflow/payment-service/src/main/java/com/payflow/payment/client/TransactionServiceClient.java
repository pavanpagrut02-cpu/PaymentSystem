package com.payflow.payment.client;

import com.payflow.payment.dto.ApiResponse;
import com.payflow.payment.dto.TransactionRequest;
import com.payflow.payment.dto.TransactionResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "transaction-service", fallback = TransactionServiceClientFallback.class)
public interface TransactionServiceClient {

    @PostMapping("/api/transactions")
    ApiResponse<TransactionResponse> createTransaction(@RequestBody TransactionRequest request);
}
