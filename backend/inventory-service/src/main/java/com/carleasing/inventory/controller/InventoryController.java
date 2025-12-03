package com.carleasing.inventory.controller;

import com.carleasing.inventory.dto.CarView;
import com.carleasing.inventory.dto.CreateCarRequest;
import com.carleasing.inventory.dto.CreateCarResponse;
import com.carleasing.inventory.service.InventoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/inventory")
@RequiredArgsConstructor
public class InventoryController {
    private final InventoryService inventoryService;

    @GetMapping("/cars")
    public List<CarView> getCars() {
        return inventoryService.findAll();
    }

    @GetMapping("/car/id/{id}")
    public CarView findById(@PathVariable UUID id) {
        return inventoryService.findById(id);
    }

    @GetMapping("/car/vin/{vin}")
    public CarView findByVin(@PathVariable String vin) {
        return inventoryService.findByVin(vin);
    }

    @PostMapping("/car")
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('ADMIN')")
    public CreateCarResponse createCar(@RequestBody CreateCarRequest createCarRequest) {
        return inventoryService.createCar(createCarRequest);
    }

    @DeleteMapping("/car/id/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasAuthority('ADMIN')")
    public void deleteCar(@PathVariable UUID id) {
        inventoryService.deleteCar(id);
    }
}
