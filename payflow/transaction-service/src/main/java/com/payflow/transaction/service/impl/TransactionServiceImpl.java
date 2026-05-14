package com.payflow.transaction.service.impl;

import com.payflow.transaction.dto.TransactionRequest;
import com.payflow.transaction.dto.TransactionResponse;
import com.payflow.transaction.entity.Transaction;
import com.payflow.transaction.entity.TransactionStatus;
import com.payflow.transaction.entity.TransactionType;
import com.payflow.transaction.repository.TransactionRepository;
import com.payflow.transaction.service.TransactionService;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class TransactionServiceImpl implements TransactionService {

    private final TransactionRepository transactionRepository;

    @Override
    @Transactional
    public TransactionResponse createTransaction(TransactionRequest request) {
        Transaction transaction = Transaction.builder()
                .senderId(request.getSenderId())
                .receiverId(request.getReceiverId())
                .amount(request.getAmount())
                .description(request.getDescription())
                .senderName(request.getSenderName())
                .receiverName(request.getReceiverName())
                .type(TransactionType.valueOf(request.getType()))
                .status(TransactionStatus.valueOf(request.getStatus()))
                .referenceId(request.getReferenceId() != null ? request.getReferenceId() : UUID.randomUUID())
                .build();

        transaction = transactionRepository.save(transaction);
        log.info("Transaction recorded: id={}, status={}", transaction.getId(), transaction.getStatus());
        return toResponse(transaction);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<TransactionResponse> getTransactionHistory(UUID userId, Pageable pageable) {
        return transactionRepository
                .findBySenderIdOrReceiverIdOrderByCreatedAtDesc(userId, userId, pageable)
                .map(this::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public TransactionResponse getTransactionById(UUID transactionId) {
        Transaction transaction = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new EntityNotFoundException("Transaction not found: " + transactionId));
        return toResponse(transaction);
    }

    // ── Mapper ────────────────────────────────────────────────────────────────

    private TransactionResponse toResponse(Transaction t) {
        return TransactionResponse.builder()
                .id(t.getId())
                .senderId(t.getSenderId())
                .receiverId(t.getReceiverId())
                .amount(t.getAmount())
                .currency(t.getCurrency())
                .status(t.getStatus().name())
                .type(t.getType().name())
                .description(t.getDescription())
                .senderName(t.getSenderName())
                .receiverName(t.getReceiverName())
                .referenceId(t.getReferenceId())
                .createdAt(t.getCreatedAt())
                .updatedAt(t.getUpdatedAt())
                .build();
    }
}
