package com.payflow.payment.client;

import com.payflow.payment.dto.ApiResponse;
import com.payflow.payment.dto.TransactionEmailRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "email-service", fallback = EmailServiceClientFallback.class)
public interface EmailServiceClient {

    @PostMapping("/api/email/transaction")
    ApiResponse<Void> sendTransactionEmail(@RequestBody TransactionEmailRequest request);
}
