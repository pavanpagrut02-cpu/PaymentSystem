package com.payflow.transaction.repository;

import com.payflow.transaction.entity.Transaction;
import com.payflow.transaction.entity.TransactionStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, UUID> {

    Page<Transaction> findBySenderIdOrReceiverIdOrderByCreatedAtDesc(
            UUID senderId, UUID receiverId, Pageable pageable);

    List<Transaction> findBySenderIdOrderByCreatedAtDesc(UUID senderId);

    List<Transaction> findByReceiverIdOrderByCreatedAtDesc(UUID receiverId);

    @Query("SELECT t FROM Transaction t WHERE (t.senderId = :userId OR t.receiverId = :userId) " +
           "AND t.status = :status ORDER BY t.createdAt DESC")
    Page<Transaction> findByUserIdAndStatus(UUID userId, TransactionStatus status, Pageable pageable);
}
