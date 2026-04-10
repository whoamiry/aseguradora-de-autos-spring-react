package com.aseguradora.demo.service;

import com.aseguradora.demo.dto.PaymentDto;
import com.aseguradora.demo.model.Payment;
import com.aseguradora.demo.model.Policy;
import com.aseguradora.demo.repository.PaymentRepository;
import com.aseguradora.demo.repository.PolicyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class PaymentService {

  private final PaymentRepository paymentRepository;
  private final PolicyRepository policyRepository;

  @Transactional(readOnly = true)
  public List<Payment> findAll(UUID policyId) {
    if (policyId != null) {
      return paymentRepository.findByPolicy_Id(policyId);
    }
    return paymentRepository.findAll();
  }

  @Transactional(readOnly = true)
  public Payment findById(UUID id) {
    return paymentRepository.findById(id)
        .orElseThrow(() -> new NotFoundException("Pago no encontrado: " + id));
  }

  public Payment create(PaymentDto dto) {
    Policy policy = policyRepository.findById(dto.getPolicyId())
        .orElseThrow(() -> new NotFoundException("Póliza no encontrada: " + dto.getPolicyId()));

    Payment p = Payment.builder()
        .policy(policy)
        .amount(dto.getAmount())
        .paymentDate(dto.getPaymentDate())
        .paymentMethod(dto.getPaymentMethod())
        .status(dto.getStatus())
        .reference(dto.getReference())
        .build();
    return paymentRepository.save(p);
  }

  public Payment update(UUID id, PaymentDto dto) {
    Payment p = findById(id);
    Policy policy = policyRepository.findById(dto.getPolicyId())
        .orElseThrow(() -> new NotFoundException("Póliza no encontrada: " + dto.getPolicyId()));
    p.setPolicy(policy);
    p.setAmount(dto.getAmount());
    p.setPaymentDate(dto.getPaymentDate());
    p.setPaymentMethod(dto.getPaymentMethod());
    p.setStatus(dto.getStatus());
    p.setReference(dto.getReference());
    return paymentRepository.save(p);
  }

  public void delete(UUID id) {
    if (!paymentRepository.existsById(id)) {
      throw new NotFoundException("Pago no encontrado: " + id);
    }
    paymentRepository.deleteById(id);
  }
}

