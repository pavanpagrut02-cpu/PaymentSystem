package com.payflow.payment.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "qr_codes")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QRCode {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "user_id", unique = true, nullable = false)
    private UUID userId;

    /** The encoded payload – typically the user's UUID or phone number. */
    @Column(name = "qr_data", nullable = false, length = 512)
    private String qrData;

    /** QR code image stored as a Base64-encoded PNG string. */
    @Column(name = "qr_image_base64", columnDefinition = "TEXT")
    private String qrImageBase64;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;
}
