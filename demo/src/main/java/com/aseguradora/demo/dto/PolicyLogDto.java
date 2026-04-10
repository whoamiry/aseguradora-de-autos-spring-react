package com.aseguradora.demo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class PolicyLogDto {
  private UUID id;

  @NotNull
  private UUID policyId;

  @NotBlank
  private String action;

  private String description;

  @NotNull
  private UUID performedById;

  private LocalDateTime createdAt;
}

