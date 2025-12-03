package com.carleasing.inventory.service;

import com.carleasing.inventory.dto.CarView;
import com.carleasing.inventory.dto.CreateCarRequest;
import com.carleasing.inventory.dto.CreateCarResponse;
import com.carleasing.inventory.exception.CarAlreadyExists;
import com.carleasing.inventory.exception.CarNotFoundException;
import com.carleasing.inventory.mapper.CarMapper;
import com.carleasing.inventory.model.Car;
import com.carleasing.inventory.repository.CarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class InventoryService {
    private final CarRepository carRepository;
    private final CarMapper carMapper;

    public List<CarView> findAll() {
        List<Car> cars = carRepository.findAll();
        List<CarView> carViews = cars.stream().map(car -> new CarView(car)).toList();
        return new ArrayList<>(carViews);
    }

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

    public CreateCarResponse createCar(CreateCarRequest carRequest) {
        if(carRepository.existsByVin(carRequest.vin())) {
            throw new CarAlreadyExists("Car with VIN " + carRequest.vin() + " already exists");
        }
        Car createdCar = carRepository.save(carMapper.toEntity(carRequest));
        return new CreateCarResponse(carMapper.toView(createdCar));
    }

    public void deleteCar(UUID id) {
        Car foundCar = carRepository.findById(id).orElse(null);
        if(foundCar == null) {
            throw new CarNotFoundException("Car with id " + id + " not found");
        }

        carRepository.delete(foundCar);
    }
}
