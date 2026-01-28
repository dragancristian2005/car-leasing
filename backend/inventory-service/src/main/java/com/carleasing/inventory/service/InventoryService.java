package com.carleasing.inventory.service;

import com.carleasing.inventory.dto.CarFilter;
import com.carleasing.inventory.dto.CarView;
import com.carleasing.inventory.dto.CreateCarRequest;
import com.carleasing.inventory.dto.CreateCarResponse;
import com.carleasing.inventory.exception.CarAlreadyExists;
import com.carleasing.inventory.exception.CarNotFoundException;
import com.carleasing.inventory.mapper.CarMapper;
import com.carleasing.inventory.model.Car;
import com.carleasing.inventory.repository.CarRepository;
import com.carleasing.inventory.utility.CarSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class InventoryService {

    private final CarRepository carRepository;
    private final CarMapper carMapper;

    public List<CarView> findAll(CarFilter carFilter) {
        return carRepository.findAll(CarSpecification.filterBy(carFilter))
                .stream()
                .map(carMapper::toView)
                .toList();
    }

    public List<String> getAllBrands() {
        return carRepository.findDistinctBrands();
    }

    public CarView findById(UUID id) {
        return carRepository.findById(id)
                .map(carMapper::toView)
                .orElseThrow(() -> new CarNotFoundException("Car with id " + id + " not found"));
    }

    public CarView findByVin(String vin) {
        return carRepository.findByVin(vin)
                .map(carMapper::toView)
                .orElseThrow(() -> new CarNotFoundException("Car with VIN " + vin + " not found"));
    }

    public CreateCarResponse createCar(CreateCarRequest carRequest) {
        if (carRepository.existsByVin(carRequest.vin())) {
            throw new CarAlreadyExists("Car with VIN " + carRequest.vin() + " already exists");
        }

        Car carEntity = carMapper.toEntity(carRequest);
        Car savedCar = carRepository.save(carEntity);

        return new CreateCarResponse(carMapper.toView(savedCar));
    }

    public CarView updateCar(UUID id, CreateCarRequest carRequest) {
        Car existingCar = carRepository.findById(id)
                .orElseThrow(() -> new CarNotFoundException("Car with id " + id + " not found"));

        // Check if VIN is being changed to one that already exists
        if (!existingCar.getVin().equals(carRequest.vin()) && carRepository.existsByVin(carRequest.vin())) {
            throw new CarAlreadyExists("Car with VIN " + carRequest.vin() + " already exists");
        }

        carMapper.updateEntityFromRequest(carRequest, existingCar);
        Car updatedCar = carRepository.save(existingCar);
        return carMapper.toView(updatedCar);
    }

    public void deleteCar(UUID id) {
        if (!carRepository.existsById(id)) {
            throw new CarNotFoundException("Car with id " + id + " not found");
        }
        carRepository.deleteById(id);
    }
}
