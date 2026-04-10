package com.aseguradora.demo.repository;

import com.aseguradora.demo.model.PolicyDocument;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface PolicyDocumentRepository extends JpaRepository<PolicyDocument, UUID> {
  List<PolicyDocument> findByPolicy_Id(UUID policyId);
}

