package com.aseguradora.demo.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "policies")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Policy {

  @Id
  @GeneratedValue
  private UUID id;

  @Column(name = "policy_number", nullable = false, unique = true)
  private String policyNumber;

  @ManyToOne(optional = false, fetch = FetchType.LAZY)
  @JoinColumn(name = "client_id", nullable = false)
  private Client client;

  @ManyToOne(optional = false, fetch = FetchType.LAZY)
  @JoinColumn(name = "vehicle_id", nullable = false)
  private Vehicle vehicle;

  @ManyToOne(optional = false, fetch = FetchType.LAZY)
  @JoinColumn(name = "created_by", nullable = false)
  private AdminUser createdBy;

  // --- Cobertura embebida (independiente por póliza) ---
  @Column(name = "coverage_name", nullable = false)
  private String coverageName;

  @Column(name = "coverage_description", columnDefinition = "TEXT")
  private String coverageDescription;

  /** MONTHLY o ANNUAL */
  @Column(name = "payment_frequency", nullable = false)
  private String paymentFrequency;

  /** Plazo en meses: 1, 3, 6, 12, 24, 36 */
  @Column(name = "term_months", nullable = false)
  private Integer termMonths;

  @Column(name = "start_date", nullable = false)
  private LocalDate startDate;

  @Column(name = "end_date", nullable = false)
  private LocalDate endDate;

  /** Prima por periodo (mensual o anual según paymentFrequency) */
  @Column(name = "premium", nullable = false, precision = 15, scale = 2)
  private BigDecimal premium;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private PolicyStatus status;

  @Column(columnDefinition = "TEXT")
  private String notes;

  @CreationTimestamp
  @Column(name = "created_at", updatable = false)
  private LocalDateTime createdAt;

  @UpdateTimestamp
  @Column(name = "updated_at")
  private LocalDateTime updatedAt;
}
