package com.aseguradora.demo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class PolicyDocumentDto {
  private UUID id;

  @NotNull
  private UUID policyId;

  @NotBlank
  private String fileUrl;

  @NotNull
  private LocalDateTime generatedAt;
}

