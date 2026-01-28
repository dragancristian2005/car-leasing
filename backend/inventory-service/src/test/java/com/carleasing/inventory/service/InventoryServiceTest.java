package com.carleasing.inventory.service;

import com.carleasing.common.model.AcquisitionType;
import com.carleasing.common.model.Fuel;
import com.carleasing.common.model.Transmission;
import com.carleasing.inventory.dto.CarView;
import com.carleasing.inventory.dto.CreateCarRequest;
import com.carleasing.inventory.dto.CreateCarResponse;
import com.carleasing.inventory.exception.CarAlreadyExists;
import com.carleasing.inventory.exception.CarNotFoundException;
import com.carleasing.inventory.mapper.CarMapper;
import com.carleasing.inventory.model.Car;
import com.carleasing.inventory.repository.CarRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class InventoryServiceTest {

    @Mock
    private CarRepository carRepository;
    @Mock
    private CarMapper carMapper;

    @InjectMocks
    private InventoryService inventoryService;

    private CreateCarRequest createCarRequest;
    private Car car;
    private CarView carView;
    private UUID carId;

    @BeforeEach
    void setUp() {
        carId = UUID.randomUUID();
        createCarRequest = new CreateCarRequest(
                "VIN123", "Toyota", "Camry", "Sedan", Transmission.MANUAL,
                1500, Fuel.PETROL, AcquisitionType.PURCHASE, "Blue", 25000.0,
                0, 2023, 200, 220, 5
        );

        car = new Car();
        car.setId(carId);
        car.setVin("VIN123");

        carView = new CarView(
                carId, "VIN123", "Toyota", "Sedan", Transmission.MANUAL,
                1500, Fuel.PETROL, AcquisitionType.PURCHASE, "Camry", "Blue", 25000.0,
                0, 2023, 200, 220, 5
        );
    }

    @Test
    void createCar_ShouldReturnResponse_WhenCarDoesNotExist() {
        when(carRepository.existsByVin(createCarRequest.vin())).thenReturn(false);
        when(carMapper.toEntity(createCarRequest)).thenReturn(car);
        when(carRepository.save(car)).thenReturn(car);
        when(carMapper.toView(car)).thenReturn(carView);

        CreateCarResponse response = inventoryService.createCar(createCarRequest);

        assertNotNull(response);
        assertEquals(carView, response.car());
        verify(carRepository).save(car);
    }

    @Test
    void createCar_ShouldThrowException_WhenCarAlreadyExists() {
        when(carRepository.existsByVin(createCarRequest.vin())).thenReturn(true);

        assertThrows(CarAlreadyExists.class, () -> inventoryService.createCar(createCarRequest));
        verify(carRepository, never()).save(any(Car.class));
    }

    @Test
    void findById_ShouldReturnCarView_WhenCarExists() {
        when(carRepository.findById(carId)).thenReturn(Optional.of(car));
        when(carMapper.toView(car)).thenReturn(carView);

        CarView result = inventoryService.findById(carId);

        assertNotNull(result);
        assertEquals(carId, result.id());
    }

    @Test
    void findById_ShouldThrowException_WhenCarNotFound() {
        when(carRepository.findById(carId)).thenReturn(Optional.empty());

        assertThrows(CarNotFoundException.class, () -> inventoryService.findById(carId));
    }

    @Test
    void deleteCar_ShouldDelete_WhenCarExists() {
        when(carRepository.existsById(carId)).thenReturn(true);

        inventoryService.deleteCar(carId);

        verify(carRepository).deleteById(carId);
    }

    @Test
    void deleteCar_ShouldThrowException_WhenCarNotFound() {
        when(carRepository.existsById(carId)).thenReturn(false);

        assertThrows(CarNotFoundException.class, () -> inventoryService.deleteCar(carId));
        verify(carRepository, never()).deleteById(any());
    }
}
