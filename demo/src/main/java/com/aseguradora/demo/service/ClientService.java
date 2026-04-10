package com.aseguradora.demo.service;

import com.aseguradora.demo.dto.ClientDto;
import com.aseguradora.demo.model.Client;
import com.aseguradora.demo.repository.ClientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class ClientService {

  private final ClientRepository clientRepository;

  @Transactional(readOnly = true)
  public List<Client> findAll() {
    return clientRepository.findAll();
  }

  @Transactional(readOnly = true)
  public Client findById(UUID id) {
    return clientRepository.findById(id)
        .orElseThrow(() -> new NotFoundException("Cliente no encontrado: " + id));
  }

  public Client create(ClientDto dto) {
    Client c = Client.builder()
        .fullName(dto.getFullName())
        .email(dto.getEmail())
        .phone(dto.getPhone())
        .address(dto.getAddress())
        .rfc(dto.getRfc())
        .active(dto.isActive())
        .build();
    return clientRepository.save(c);
  }

  public Client update(UUID id, ClientDto dto) {
    Client c = findById(id);
    c.setFullName(dto.getFullName());
    c.setEmail(dto.getEmail());
    c.setPhone(dto.getPhone());
    c.setAddress(dto.getAddress());
    c.setRfc(dto.getRfc());
    c.setActive(dto.isActive());
    return clientRepository.save(c);
  }

  public void delete(UUID id) {
    if (!clientRepository.existsById(id)) {
      throw new NotFoundException("Cliente no encontrado: " + id);
    }
    clientRepository.deleteById(id);
  }
}

