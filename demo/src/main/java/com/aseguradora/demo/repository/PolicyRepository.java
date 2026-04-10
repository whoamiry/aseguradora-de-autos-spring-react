package com.aseguradora.demo.repository;

import com.aseguradora.demo.model.Policy;
import com.aseguradora.demo.model.PolicyStatus;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface PolicyRepository extends JpaRepository<Policy, UUID> {
  boolean existsByPolicyNumber(String policyNumber);

  @EntityGraph(attributePaths = {"client", "vehicle", "createdBy"})
  List<Policy> findByClient_Id(UUID clientId);

  @EntityGraph(attributePaths = {"client", "vehicle", "createdBy"})
  List<Policy> findByVehicle_Id(UUID vehicleId);

  @EntityGraph(attributePaths = {"client", "vehicle", "createdBy"})
  List<Policy> findByStatus(PolicyStatus status);

  @Override
  @EntityGraph(attributePaths = {"client", "vehicle", "createdBy"})
  List<Policy> findAll();

  @Override
  @EntityGraph(attributePaths = {"client", "vehicle", "createdBy"})
  java.util.Optional<Policy> findById(UUID id);
}
