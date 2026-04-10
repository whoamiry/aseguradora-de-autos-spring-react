package com.aseguradora.demo.controller;

import com.aseguradora.demo.dto.PaymentDto;
import com.aseguradora.demo.model.Payment;
import com.aseguradora.demo.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

  private final PaymentService paymentService;

  @GetMapping
  public List<Payment> getAll(@RequestParam(required = false) UUID policyId) {
    return paymentService.findAll(policyId);
  }

  @GetMapping("/{id}")
  public Payment getById(@PathVariable UUID id) {
    return paymentService.findById(id);
  }

  @PostMapping
  public ResponseEntity<Payment> create(@Valid @RequestBody PaymentDto dto) {
    Payment created = paymentService.create(dto);
    return ResponseEntity.created(URI.create("/api/payments/" + created.getId())).body(created);
  }

  @PutMapping("/{id}")
  public Payment update(@PathVariable UUID id, @Valid @RequestBody PaymentDto dto) {
    return paymentService.update(id, dto);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable UUID id) {
    paymentService.delete(id);
    return ResponseEntity.noContent().build();
  }
}

