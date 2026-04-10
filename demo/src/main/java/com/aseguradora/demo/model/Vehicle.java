package com.aseguradora.demo.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "vehicles")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonIgnoreProperties({"client"})
public class Vehicle {

  @Id
  @GeneratedValue
  private UUID id;

  @ManyToOne(optional = false, fetch = FetchType.LAZY)
  @JoinColumn(name = "client_id", nullable = false)
  private Client client;

  @Column(nullable = false)
  private String brand;

  @Column(nullable = false)
  private String model;

  @Column(name = "year", nullable = false)
  private Integer year;

  @Column(nullable = false, unique = true)
  private String plates;

  @Column(nullable = false, unique = true)
  private String vin;

  @Column(nullable = false)
  private String color;

  @CreationTimestamp
  @Column(name = "created_at", updatable = false)
  private LocalDateTime createdAt;

  /**
   * Solo para JSON; no se persiste (la FK es {@link #client}).
   */
  @Transient
  @JsonProperty("clientId")
  public UUID getClientId() {
    return client != null ? client.getId() : null;
  }
}

