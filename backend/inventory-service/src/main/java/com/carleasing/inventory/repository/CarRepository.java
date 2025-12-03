package com.carleasing.inventory.repository;

import com.carleasing.inventory.model.Car;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface CarRepository extends JpaRepository<Car, UUID> {

    Optional<Car> findByVin(String vin);
    boolean existsByVin(String vin);
}
