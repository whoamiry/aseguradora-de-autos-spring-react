package com.aseguradora.demo.service;

import com.aseguradora.demo.dto.VehicleDto;
import com.aseguradora.demo.model.Client;
import com.aseguradora.demo.model.Vehicle;
import com.aseguradora.demo.repository.ClientRepository;
import com.aseguradora.demo.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class VehicleService {

  private final VehicleRepository vehicleRepository;
  private final ClientRepository clientRepository;

  @Transactional(readOnly = true)
  public List<Vehicle> findAll(UUID clientId) {
    if (clientId != null) {
      return vehicleRepository.findByClient_IdWithClient(clientId);
    }
    return vehicleRepository.findAllWithClient();
  }

  @Transactional(readOnly = true)
  public Vehicle findById(UUID id) {
    return vehicleRepository.findById(id)
        .orElseThrow(() -> new NotFoundException("Vehículo no encontrado: " + id));
  }

  public Vehicle create(VehicleDto dto) {
    Client client = clientRepository.findById(dto.getClientId())
        .orElseThrow(() -> new NotFoundException("Cliente no encontrado: " + dto.getClientId()));

    Vehicle v = Vehicle.builder()
        .client(client)
        .brand(dto.getBrand())
        .model(dto.getModel())
        .year(dto.getYear())
        .plates(dto.getPlates())
        .vin(dto.getVin())
        .color(dto.getColor())
        .build();
    return vehicleRepository.save(v);
  }

  public Vehicle update(UUID id, VehicleDto dto) {
    Vehicle v = findById(id);
    Client client = clientRepository.findById(dto.getClientId())
        .orElseThrow(() -> new NotFoundException("Cliente no encontrado: " + dto.getClientId()));
    v.setClient(client);
    v.setBrand(dto.getBrand());
    v.setModel(dto.getModel());
    v.setYear(dto.getYear());
    v.setPlates(dto.getPlates());
    v.setVin(dto.getVin());
    v.setColor(dto.getColor());
    return vehicleRepository.save(v);
  }

  public void delete(UUID id) {
    if (!vehicleRepository.existsById(id)) {
      throw new NotFoundException("Vehículo no encontrado: " + id);
    }
    vehicleRepository.deleteById(id);
  }
}

