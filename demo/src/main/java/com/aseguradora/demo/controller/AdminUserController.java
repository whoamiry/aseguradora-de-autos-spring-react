package com.aseguradora.demo.controller;

import com.aseguradora.demo.dto.AdminUserDto;
import com.aseguradora.demo.model.AdminUser;
import com.aseguradora.demo.service.AdminUserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin-users")
@RequiredArgsConstructor
public class AdminUserController {

  private final AdminUserService adminUserService;

  @GetMapping
  public List<AdminUser> getAll() {
    return adminUserService.findAll();
  }

  @GetMapping("/{id}")
  public AdminUser getById(@PathVariable UUID id) {
    return adminUserService.findById(id);
  }

  @PostMapping
  public ResponseEntity<AdminUser> create(@Valid @RequestBody AdminUserDto dto) {
    AdminUser created = adminUserService.create(dto);
    return ResponseEntity.created(URI.create("/api/admin-users/" + created.getId())).body(created);
  }

  @PutMapping("/{id}")
  public AdminUser update(@PathVariable UUID id, @Valid @RequestBody AdminUserDto dto) {
    return adminUserService.update(id, dto);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable UUID id) {
    adminUserService.delete(id);
    return ResponseEntity.noContent().build();
  }
}

