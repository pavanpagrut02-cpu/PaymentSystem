package com.payflow.payment.controller;

import com.payflow.payment.dto.ApiResponse;
import com.payflow.payment.dto.QRCodeDto;
import com.payflow.payment.dto.QRScanRequest;
import com.payflow.payment.dto.UserDto;
import com.payflow.payment.service.QRCodeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/qr")
@RequiredArgsConstructor
@Tag(name = "QR Code", description = "Generate and scan QR codes")
@SecurityRequirement(name = "bearerAuth")
public class QRController {

    private final QRCodeService qrCodeService;

    @GetMapping("/generate/{userId}")
    @Operation(summary = "Generate (or retrieve) a QR code for a user")
    public ResponseEntity<ApiResponse<QRCodeDto>> generate(@PathVariable UUID userId) {
        QRCodeDto qrCode = qrCodeService.generateQRCode(userId);
        return ResponseEntity.ok(ApiResponse.success("QR code generated", qrCode));
    }

    @PostMapping("/scan")
    @Operation(summary = "Scan a QR code to retrieve the associated user details")
    public ResponseEntity<ApiResponse<UserDto>> scan(@Valid @RequestBody QRScanRequest request) {
        UserDto user = qrCodeService.scanQRCode(request.getQrData());
        return ResponseEntity.ok(ApiResponse.success("QR code scanned successfully", user));
    }
}
