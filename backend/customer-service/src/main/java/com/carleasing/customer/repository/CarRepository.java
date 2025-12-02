package com.carleasing.customer.repository;

import com.carleasing.customer.model.Car;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface CarRepository extends JpaRepository<Car, UUID> {

    Optional<Car> findByVin(String vin);
}
