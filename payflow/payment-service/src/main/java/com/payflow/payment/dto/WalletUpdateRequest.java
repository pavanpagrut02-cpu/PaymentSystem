package com.payflow.payment.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.UUID;

/** Mirrors com.payflow.user.dto.WalletUpdateRequest for Feign calls. */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WalletUpdateRequest {

    @NotNull
    private UUID userId;

    @NotNull
    @DecimalMin("0.01")
    private BigDecimal amount;
}
