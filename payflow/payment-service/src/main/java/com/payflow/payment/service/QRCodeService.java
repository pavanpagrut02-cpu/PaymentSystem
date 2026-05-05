package com.payflow.payment.service;

import com.payflow.payment.dto.QRCodeDto;
import com.payflow.payment.dto.UserDto;

import java.util.UUID;

public interface QRCodeService {

    QRCodeDto generateQRCode(UUID userId);

    UserDto scanQRCode(String qrData);
}
