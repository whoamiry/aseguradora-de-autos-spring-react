package com.aseguradora.demo.controller;

import com.aseguradora.demo.dto.VehicleDto;
import com.aseguradora.demo.model.Vehicle;
import com.aseguradora.demo.service.VehicleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/vehicles")
@RequiredArgsConstructor
public class VehicleController {

  private final VehicleService vehicleService;

  @GetMapping
  public List<Vehicle> getAll(@RequestParam(required = false) UUID clientId) {
    return vehicleService.findAll(clientId);
  }

  @GetMapping("/{id}")
  public Vehicle getById(@PathVariable UUID id) {
    return vehicleService.findById(id);
  }

  @PostMapping
  public ResponseEntity<Vehicle> create(@Valid @RequestBody VehicleDto dto) {
    Vehicle created = vehicleService.create(dto);
    return ResponseEntity.created(URI.create("/api/vehicles/" + created.getId())).body(created);
  }

  @PutMapping("/{id}")
  public Vehicle update(@PathVariable UUID id, @Valid @RequestBody VehicleDto dto) {
    return vehicleService.update(id, dto);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable UUID id) {
    vehicleService.delete(id);
    return ResponseEntity.noContent().build();
  }
}

