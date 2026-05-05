package com.payflow.payment.repository;

import com.payflow.payment.entity.QRCode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface QRCodeRepository extends JpaRepository<QRCode, UUID> {

    Optional<QRCode> findByUserId(UUID userId);

    Optional<QRCode> findByQrData(String qrData);
}
