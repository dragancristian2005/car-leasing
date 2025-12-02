package com.carleasing.customer.service;

import com.carleasing.customer.dto.CarView;
import com.carleasing.customer.exception.CarNotFoundException;
import com.carleasing.customer.model.Car;
import com.carleasing.customer.repository.CarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CustomerService {
    private final CarRepository carRepository;

    public CarView findById(UUID id) {
        Car foundCar = carRepository.findById(id).orElse(null);
        if(foundCar == null) {
            throw new CarNotFoundException("Car with id " + id + " not found");
        }
        return new CarView(foundCar);
    }

    public CarView findByVin(String vin) {
        Car foundCar = carRepository.findByVin(vin).orElse(null);
        if(foundCar == null) {
            throw new CarNotFoundException("Car with VIN " + vin + " not found");
        }
        return new CarView(foundCar);
    }
}
