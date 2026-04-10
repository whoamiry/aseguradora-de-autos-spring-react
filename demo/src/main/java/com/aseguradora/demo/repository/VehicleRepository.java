package com.aseguradora.demo.repository;

import com.aseguradora.demo.model.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface VehicleRepository extends JpaRepository<Vehicle, UUID> {

  @Query("SELECT DISTINCT v FROM Vehicle v JOIN FETCH v.client")
  List<Vehicle> findAllWithClient();

  @Query("SELECT DISTINCT v FROM Vehicle v JOIN FETCH v.client WHERE v.client.id = :clientId")
  List<Vehicle> findByClient_IdWithClient(@Param("clientId") UUID clientId);
}

