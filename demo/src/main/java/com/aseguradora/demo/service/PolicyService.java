package com.aseguradora.demo.service;

import com.aseguradora.demo.dto.PolicyDto;
import com.aseguradora.demo.model.*;
import com.aseguradora.demo.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Year;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class PolicyService {

  private final PolicyRepository policyRepository;
  private final ClientRepository clientRepository;
  private final VehicleRepository vehicleRepository;
  private final AdminUserRepository adminUserRepository;
  private final PolicyLogRepository policyLogRepository;

  @Transactional(readOnly = true)
  public List<Policy> findAll(UUID clientId, UUID vehicleId, PolicyStatus status) {
    if (clientId != null) return policyRepository.findByClient_Id(clientId);
    if (vehicleId != null) return policyRepository.findByVehicle_Id(vehicleId);
    if (status != null) return policyRepository.findByStatus(status);
    return policyRepository.findAll();
  }

  @Transactional(readOnly = true)
  public Policy findById(UUID id) {
    return policyRepository.findById(id)
        .orElseThrow(() -> new NotFoundException("Póliza no encontrada: " + id));
  }

  public Policy create(PolicyDto dto) {
    Client client = clientRepository.findById(dto.getClientId())
        .orElseThrow(() -> new NotFoundException("Cliente no encontrado: " + dto.getClientId()));
    Vehicle vehicle = vehicleRepository.findById(dto.getVehicleId())
        .orElseThrow(() -> new NotFoundException("Vehículo no encontrado: " + dto.getVehicleId()));
    AdminUser createdBy = adminUserRepository.findById(dto.getCreatedById())
        .orElseThrow(() -> new NotFoundException("AdminUser no encontrado: " + dto.getCreatedById()));

    String policyNumber = dto.getPolicyNumber();
    if (policyNumber == null || policyNumber.isBlank()) {
      policyNumber = generatePolicyNumber();
    }
    if (policyRepository.existsByPolicyNumber(policyNumber)) {
      throw new IllegalArgumentException("policy_number ya existe: " + policyNumber);
    }

    Policy p = Policy.builder()
        .policyNumber(policyNumber)
        .client(client)
        .vehicle(vehicle)
        .createdBy(createdBy)
        .coverageName(dto.getCoverageName())
        .coverageDescription(dto.getCoverageDescription())
        .paymentFrequency(dto.getPaymentFrequency())
        .termMonths(dto.getTermMonths())
        .startDate(dto.getStartDate())
        .endDate(dto.getEndDate())
        .premium(dto.getPremium())
        .status(dto.getStatus())
        .notes(dto.getNotes())
        .build();

    Policy saved = policyRepository.save(p);

    policyLogRepository.save(PolicyLog.builder()
        .policy(saved)
        .action("CREATED")
        .description("Póliza creada")
        .performedBy(createdBy)
        .build());

    return saved;
  }

  public Policy update(UUID id, PolicyDto dto) {
    Policy p = findById(id);

    Client client = clientRepository.findById(dto.getClientId())
        .orElseThrow(() -> new NotFoundException("Cliente no encontrado: " + dto.getClientId()));
    Vehicle vehicle = vehicleRepository.findById(dto.getVehicleId())
        .orElseThrow(() -> new NotFoundException("Vehículo no encontrado: " + dto.getVehicleId()));
    AdminUser performedBy = adminUserRepository.findById(dto.getCreatedById())
        .orElseThrow(() -> new NotFoundException("AdminUser no encontrado: " + dto.getCreatedById()));

    p.setClient(client);
    p.setVehicle(vehicle);
    p.setCoverageName(dto.getCoverageName());
    p.setCoverageDescription(dto.getCoverageDescription());
    p.setPaymentFrequency(dto.getPaymentFrequency());
    p.setTermMonths(dto.getTermMonths());
    p.setStartDate(dto.getStartDate());
    p.setEndDate(dto.getEndDate());
    p.setPremium(dto.getPremium());
    p.setStatus(dto.getStatus());
    p.setNotes(dto.getNotes());

    Policy saved = policyRepository.save(p);

    policyLogRepository.save(PolicyLog.builder()
        .policy(saved)
        .action("UPDATED")
        .description("Póliza actualizada")
        .performedBy(performedBy)
        .build());

    return saved;
  }

  public void delete(UUID id) {
    if (!policyRepository.existsById(id)) {
      throw new NotFoundException("Póliza no encontrada: " + id);
    }

    // Evita el error de integridad referencial
    List<PolicyLog> logs = policyLogRepository.findByPolicy_IdOrderByCreatedAtDesc(id);
    policyLogRepository.deleteAll(logs);

    policyRepository.deleteById(id);
  }

  private String generatePolicyNumber() {
    String year = String.valueOf(Year.now().getValue());
    String token = UUID.randomUUID().toString().replace("-", "").substring(0, 8).toUpperCase();
    return "POL-" + year + "-" + token;
  }
}
