package com.aseguradora.demo.dto;

import com.aseguradora.demo.model.PaymentMethod;
import com.aseguradora.demo.model.PaymentStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class PaymentDto {
  private UUID id;

  @NotNull
  private UUID policyId;

  @NotNull
  private BigDecimal amount;

  @NotNull
  private LocalDateTime paymentDate;

  @NotNull
  private PaymentMethod paymentMethod;

  @NotNull
  private PaymentStatus status;

  private String reference;
}

