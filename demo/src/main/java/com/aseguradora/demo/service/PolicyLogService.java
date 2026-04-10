package com.aseguradora.demo.service;

import com.aseguradora.demo.dto.PolicyLogDto;
import com.aseguradora.demo.model.AdminUser;
import com.aseguradora.demo.model.Policy;
import com.aseguradora.demo.model.PolicyLog;
import com.aseguradora.demo.repository.AdminUserRepository;
import com.aseguradora.demo.repository.PolicyLogRepository;
import com.aseguradora.demo.repository.PolicyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class PolicyLogService {

  private final PolicyLogRepository policyLogRepository;
  private final PolicyRepository policyRepository;
  private final AdminUserRepository adminUserRepository;

  @Transactional(readOnly = true)
  public List<PolicyLog> findAll(UUID policyId) {
    if (policyId != null) {
      return policyLogRepository.findByPolicy_IdOrderByCreatedAtDesc(policyId);
    }
    return policyLogRepository.findAll();
  }

  @Transactional(readOnly = true)
  public PolicyLog findById(UUID id) {
    return policyLogRepository.findById(id)
        .orElseThrow(() -> new NotFoundException("Log no encontrado: " + id));
  }

  public PolicyLog create(PolicyLogDto dto) {
    Policy policy = policyRepository.findById(dto.getPolicyId())
        .orElseThrow(() -> new NotFoundException("Póliza no encontrada: " + dto.getPolicyId()));
    AdminUser performedBy = adminUserRepository.findById(dto.getPerformedById())
        .orElseThrow(() -> new NotFoundException("AdminUser no encontrado: " + dto.getPerformedById()));

    PolicyLog log = PolicyLog.builder()
        .policy(policy)
        .action(dto.getAction())
        .description(dto.getDescription())
        .performedBy(performedBy)
        .build();
    return policyLogRepository.save(log);
  }

  public PolicyLog update(UUID id, PolicyLogDto dto) {
    PolicyLog log = findById(id);
    Policy policy = policyRepository.findById(dto.getPolicyId())
        .orElseThrow(() -> new NotFoundException("Póliza no encontrada: " + dto.getPolicyId()));
    AdminUser performedBy = adminUserRepository.findById(dto.getPerformedById())
        .orElseThrow(() -> new NotFoundException("AdminUser no encontrado: " + dto.getPerformedById()));

    log.setPolicy(policy);
    log.setAction(dto.getAction());
    log.setDescription(dto.getDescription());
    log.setPerformedBy(performedBy);
    return policyLogRepository.save(log);
  }

  public void delete(UUID id) {
    if (!policyLogRepository.existsById(id)) {
      throw new NotFoundException("Log no encontrado: " + id);
    }
    policyLogRepository.deleteById(id);
  }
}

