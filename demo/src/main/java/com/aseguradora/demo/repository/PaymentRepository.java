package com.aseguradora.demo.repository;

import com.aseguradora.demo.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface PaymentRepository extends JpaRepository<Payment, UUID> {
  List<Payment> findByPolicy_Id(UUID policyId);
}

