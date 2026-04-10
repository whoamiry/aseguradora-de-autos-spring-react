package com.aseguradora.demo.dto;

import com.aseguradora.demo.model.PolicyStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class PolicyDto {
  private UUID id;

  /** Si viene null/vacío, el backend genera uno. */
  private String policyNumber;

  @NotNull
  private UUID clientId;

  @NotNull
  private UUID vehicleId;

  @NotNull
  private UUID createdById;

  // --- Cobertura independiente embebida ---
  @NotBlank
  private String coverageName;

  private String coverageDescription;

  /** MONTHLY o ANNUAL */
  @NotBlank
  private String paymentFrequency;

  /** Plazo en meses: 1, 3, 6, 12, 24, 36 */
  @NotNull
  private Integer termMonths;

  @NotNull
  private LocalDate startDate;

  @NotNull
  private LocalDate endDate;

  /** Prima por periodo */
  @NotNull
  private BigDecimal premium;

  @NotNull
  private PolicyStatus status;

  private String notes;

  private LocalDateTime createdAt;
  private LocalDateTime updatedAt;
}
