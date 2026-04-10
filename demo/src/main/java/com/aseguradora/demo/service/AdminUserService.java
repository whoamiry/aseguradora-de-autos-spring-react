package com.aseguradora.demo.service;

import com.aseguradora.demo.dto.AdminUserDto;
import com.aseguradora.demo.model.AdminUser;
import com.aseguradora.demo.repository.AdminUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class AdminUserService {

  private final AdminUserRepository adminUserRepository;
  private final PasswordEncoder passwordEncoder;

  @Transactional(readOnly = true)
  public List<AdminUser> findAll() {
    return adminUserRepository.findAll();
  }

  @Transactional(readOnly = true)
  public AdminUser findById(UUID id) {
    return adminUserRepository.findById(id)
        .orElseThrow(() -> new NotFoundException("AdminUser no encontrado: " + id));
  }

  public AdminUser create(AdminUserDto dto) {
    AdminUser u = AdminUser.builder()
        .email(dto.getEmail())
        .password(passwordEncoder.encode(dto.getPassword()))
        .fullName(dto.getFullName())
        .build();
    return adminUserRepository.save(u);
  }

  public AdminUser update(UUID id, AdminUserDto dto) {
    AdminUser u = findById(id);
    u.setEmail(dto.getEmail());
    
    if (dto.getPassword() != null && !dto.getPassword().isEmpty()) {
       u.setPassword(passwordEncoder.encode(dto.getPassword()));
    }
    
    u.setFullName(dto.getFullName());
    return adminUserRepository.save(u);
  }

  public void delete(UUID id) {
    if (!adminUserRepository.existsById(id)) {
      throw new NotFoundException("AdminUser no encontrado: " + id);
    }
    adminUserRepository.deleteById(id);
  }
}
