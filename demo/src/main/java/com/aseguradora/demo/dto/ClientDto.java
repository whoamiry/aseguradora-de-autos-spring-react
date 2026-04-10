package com.aseguradora.demo.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class ClientDto {
  private UUID id;

  @NotBlank
  private String fullName;

  @NotBlank
  @Email
  private String email;

  @NotBlank
  private String phone;

  @NotBlank
  private String address;

  @NotBlank
  private String rfc;

  private boolean active = true;

  private LocalDateTime createdAt;
}

