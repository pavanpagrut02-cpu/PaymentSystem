package com.payflow.transaction.service;

import com.payflow.transaction.dto.TransactionRequest;
import com.payflow.transaction.dto.TransactionResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface TransactionService {

    TransactionResponse createTransaction(TransactionRequest request);

    Page<TransactionResponse> getTransactionHistory(UUID userId, Pageable pageable);

    TransactionResponse getTransactionById(UUID transactionId);
}
