package com.aseguradora.demo.service;

import com.aseguradora.demo.dto.PolicyDocumentDto;
import com.aseguradora.demo.model.Policy;
import com.aseguradora.demo.model.PolicyDocument;
import com.aseguradora.demo.repository.PolicyDocumentRepository;
import com.aseguradora.demo.repository.PolicyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class PolicyDocumentService {

  private final PolicyDocumentRepository policyDocumentRepository;
  private final PolicyRepository policyRepository;

  @Transactional(readOnly = true)
  public List<PolicyDocument> findAll(UUID policyId) {
    if (policyId != null) {
      return policyDocumentRepository.findByPolicy_Id(policyId);
    }
    return policyDocumentRepository.findAll();
  }

  @Transactional(readOnly = true)
  public PolicyDocument findById(UUID id) {
    return policyDocumentRepository.findById(id)
        .orElseThrow(() -> new NotFoundException("Documento no encontrado: " + id));
  }

  public PolicyDocument create(PolicyDocumentDto dto) {
    Policy policy = policyRepository.findById(dto.getPolicyId())
        .orElseThrow(() -> new NotFoundException("Póliza no encontrada: " + dto.getPolicyId()));
    PolicyDocument d = PolicyDocument.builder()
        .policy(policy)
        .fileUrl(dto.getFileUrl())
        .generatedAt(dto.getGeneratedAt())
        .build();
    return policyDocumentRepository.save(d);
  }

  public PolicyDocument update(UUID id, PolicyDocumentDto dto) {
    PolicyDocument d = findById(id);
    Policy policy = policyRepository.findById(dto.getPolicyId())
        .orElseThrow(() -> new NotFoundException("Póliza no encontrada: " + dto.getPolicyId()));
    d.setPolicy(policy);
    d.setFileUrl(dto.getFileUrl());
    d.setGeneratedAt(dto.getGeneratedAt());
    return policyDocumentRepository.save(d);
  }

  public void delete(UUID id) {
    if (!policyDocumentRepository.existsById(id)) {
      throw new NotFoundException("Documento no encontrado: " + id);
    }
    policyDocumentRepository.deleteById(id);
  }
}

