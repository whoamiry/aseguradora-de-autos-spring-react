package com.aseguradora.demo.repository;

import com.aseguradora.demo.model.PolicyLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface PolicyLogRepository extends JpaRepository<PolicyLog, UUID> {
  List<PolicyLog> findByPolicy_IdOrderByCreatedAtDesc(UUID policyId);
}

