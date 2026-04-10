package com.aseguradora.demo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class VehicleDto {
  private UUID id;

  @NotNull
  private UUID clientId;

  @NotBlank
  private String brand;

  @NotBlank
  private String model;

  @NotNull
  private Integer year;

  @NotBlank
  private String plates;

  @NotBlank
  private String vin;

  @NotBlank
  private String color;

  private LocalDateTime createdAt;
}

