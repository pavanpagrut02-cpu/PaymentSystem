package com.payflow.payment.service.impl;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.WriterException;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import com.google.zxing.qrcode.decoder.ErrorCorrectionLevel;
import com.payflow.payment.client.UserServiceClient;
import com.payflow.payment.dto.ApiResponse;
import com.payflow.payment.dto.QRCodeDto;
import com.payflow.payment.dto.UserDto;
import com.payflow.payment.entity.QRCode;
import com.payflow.payment.exception.PaymentException;
import com.payflow.payment.repository.QRCodeRepository;
import com.payflow.payment.service.QRCodeService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class QRCodeServiceImpl implements QRCodeService {

    private static final int QR_SIZE = 300;

    private final QRCodeRepository qrCodeRepository;
    private final UserServiceClient userServiceClient;

    @Override
    @Transactional
    public QRCodeDto generateQRCode(UUID userId) {
        // Return existing QR code if already generated
        return qrCodeRepository.findByUserId(userId)
                .map(this::toDto)
                .orElseGet(() -> createAndSave(userId));
    }

    @Override
    @Transactional(readOnly = true)
    public UserDto scanQRCode(String qrData) {
        QRCode qrCode = qrCodeRepository.findByQrData(qrData)
                .orElseThrow(() -> new PaymentException("Invalid QR code"));

        ApiResponse<UserDto> response = userServiceClient.getUserById(qrCode.getUserId());
        if (response == null || !response.isSuccess() || response.getData() == null) {
            throw new PaymentException("User associated with QR code not found");
        }
        return response.getData();
    }

    // ── Private helpers ────────────────────────────────────────────────────────

    private QRCodeDto createAndSave(UUID userId) {
        String qrData = "payflow://pay/" + userId.toString();
        String imageBase64 = generateQRImage(qrData);

        QRCode qrCode = QRCode.builder()
                .userId(userId)
                .qrData(qrData)
                .qrImageBase64(imageBase64)
                .build();
        qrCode = qrCodeRepository.save(qrCode);
        log.info("QR code generated for user {}", userId);
        return toDto(qrCode);
    }

    private String generateQRImage(String content) {
        try {
            QRCodeWriter writer = new QRCodeWriter();
            Map<EncodeHintType, Object> hints = new HashMap<>();
            hints.put(EncodeHintType.ERROR_CORRECTION, ErrorCorrectionLevel.H);
            hints.put(EncodeHintType.MARGIN, 1);

            BitMatrix matrix = writer.encode(content, BarcodeFormat.QR_CODE, QR_SIZE, QR_SIZE, hints);

            ByteArrayOutputStream pngOut = new ByteArrayOutputStream();
            MatrixToImageWriter.writeToStream(matrix, "PNG", pngOut);
            return Base64.getEncoder().encodeToString(pngOut.toByteArray());
        } catch (WriterException | IOException e) {
            throw new PaymentException("Failed to generate QR code image: " + e.getMessage());
        }
    }

    private QRCodeDto toDto(QRCode qrCode) {
        return QRCodeDto.builder()
                .id(qrCode.getId())
                .userId(qrCode.getUserId())
                .qrData(qrCode.getQrData())
                .qrImageBase64(qrCode.getQrImageBase64())
                .build();
    }
}
