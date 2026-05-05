package com.payflow.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.UUID;

/** Mirrors com.payflow.user.dto.WalletDto – used for Feign responses. */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WalletDto {

    private UUID id;
    private UUID userId;
    private BigDecimal balance;
    private String currency;
}
