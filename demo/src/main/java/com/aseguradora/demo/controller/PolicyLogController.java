package com.aseguradora.demo.controller;

import com.aseguradora.demo.dto.PolicyLogDto;
import com.aseguradora.demo.model.PolicyLog;
import com.aseguradora.demo.service.PolicyLogService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/policy-logs")
@RequiredArgsConstructor
public class PolicyLogController {

  private final PolicyLogService policyLogService;

  @GetMapping
  public List<PolicyLog> getAll(@RequestParam(required = false) UUID policyId) {
    return policyLogService.findAll(policyId);
  }

  @GetMapping("/{id}")
  public PolicyLog getById(@PathVariable UUID id) {
    return policyLogService.findById(id);
  }

  @PostMapping
  public ResponseEntity<PolicyLog> create(@Valid @RequestBody PolicyLogDto dto) {
    PolicyLog created = policyLogService.create(dto);
    return ResponseEntity.created(URI.create("/api/policy-logs/" + created.getId())).body(created);
  }

  @PutMapping("/{id}")
  public PolicyLog update(@PathVariable UUID id, @Valid @RequestBody PolicyLogDto dto) {
    return policyLogService.update(id, dto);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable UUID id) {
    policyLogService.delete(id);
    return ResponseEntity.noContent().build();
  }
}

