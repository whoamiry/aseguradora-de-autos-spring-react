package com.aseguradora.demo.controller;

import com.aseguradora.demo.dto.ClientDto;
import com.aseguradora.demo.model.Client;
import com.aseguradora.demo.service.ClientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/clients")
@RequiredArgsConstructor
public class ClientController {

  private final ClientService clientService;

  @GetMapping
  public List<Client> getAll() {
    return clientService.findAll();
  }

  @GetMapping("/{id}")
  public Client getById(@PathVariable UUID id) {
    return clientService.findById(id);
  }

  @PostMapping
  public ResponseEntity<Client> create(@Valid @RequestBody ClientDto dto) {
    Client created = clientService.create(dto);
    return ResponseEntity.created(URI.create("/api/clients/" + created.getId())).body(created);
  }

  @PutMapping("/{id}")
  public Client update(@PathVariable UUID id, @Valid @RequestBody ClientDto dto) {
    return clientService.update(id, dto);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable UUID id) {
    clientService.delete(id);
    return ResponseEntity.noContent().build();
  }
}

