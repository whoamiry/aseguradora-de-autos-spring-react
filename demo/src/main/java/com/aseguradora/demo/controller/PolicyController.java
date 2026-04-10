package com.aseguradora.demo.controller;

import com.aseguradora.demo.dto.PolicyDto;
import com.aseguradora.demo.model.Policy;
import com.aseguradora.demo.model.PolicyStatus;
import com.aseguradora.demo.service.PolicyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/policies")
@RequiredArgsConstructor
public class PolicyController {

  private final PolicyService policyService;

  @GetMapping
  public List<Policy> getAll(
      @RequestParam(required = false) UUID clientId,
      @RequestParam(required = false) UUID vehicleId,
      @RequestParam(required = false) PolicyStatus status
  ) {
    return policyService.findAll(clientId, vehicleId, status);
  }

  @GetMapping("/{id}")
  public Policy getById(@PathVariable UUID id) {
    return policyService.findById(id);
  }

  @PostMapping
  public ResponseEntity<Policy> create(@Valid @RequestBody PolicyDto dto) {
    Policy created = policyService.create(dto);
    return ResponseEntity.created(URI.create("/api/policies/" + created.getId())).body(created);
  }

  @PutMapping("/{id}")
  public Policy update(@PathVariable UUID id, @Valid @RequestBody PolicyDto dto) {
    return policyService.update(id, dto);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable UUID id) {
    policyService.delete(id);
    return ResponseEntity.noContent().build();
  }
}

