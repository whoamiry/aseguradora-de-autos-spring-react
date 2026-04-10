package com.aseguradora.demo.controller;

import com.aseguradora.demo.dto.PolicyDocumentDto;
import com.aseguradora.demo.model.PolicyDocument;
import com.aseguradora.demo.service.PolicyDocumentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/policy-documents")
@RequiredArgsConstructor
public class PolicyDocumentController {

  private final PolicyDocumentService policyDocumentService;

  @GetMapping
  public List<PolicyDocument> getAll(@RequestParam(required = false) UUID policyId) {
    return policyDocumentService.findAll(policyId);
  }

  @GetMapping("/{id}")
  public PolicyDocument getById(@PathVariable UUID id) {
    return policyDocumentService.findById(id);
  }

  @PostMapping
  public ResponseEntity<PolicyDocument> create(@Valid @RequestBody PolicyDocumentDto dto) {
    PolicyDocument created = policyDocumentService.create(dto);
    return ResponseEntity.created(URI.create("/api/policy-documents/" + created.getId())).body(created);
  }

  @PutMapping("/{id}")
  public PolicyDocument update(@PathVariable UUID id, @Valid @RequestBody PolicyDocumentDto dto) {
    return policyDocumentService.update(id, dto);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable UUID id) {
    policyDocumentService.delete(id);
    return ResponseEntity.noContent().build();
  }
}

