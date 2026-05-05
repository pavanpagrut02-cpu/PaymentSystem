package com.payflow.payment.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class QRScanRequest {

    /** Raw QR code data string decoded from a physical QR code image. */
    @NotBlank(message = "QR code data is required")
    private String qrData;
}
