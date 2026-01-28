package com.carleasing.inventory.controller;

import com.carleasing.inventory.dto.CarFilter;
import com.carleasing.inventory.dto.CarView;
import com.carleasing.inventory.dto.CreateCarRequest;
import com.carleasing.inventory.dto.CreateCarResponse;
import com.carleasing.inventory.service.InventoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("api/inventory")
@RequiredArgsConstructor
public class InventoryController {
    private final InventoryService inventoryService;

    @PostMapping("/cars")
    public ResponseEntity<List<CarView>> getCars(@RequestBody(required = false) CarFilter carFilter) {
        return ResponseEntity.ok(inventoryService.findAll(carFilter));
    }

    @GetMapping("/brands")
    public ResponseEntity<List<String>> getBrands() {
        return ResponseEntity.ok(inventoryService.getAllBrands());
    }

    @GetMapping("/car/id/{id}")
    public ResponseEntity<CarView> findById(@PathVariable UUID id) {
        return ResponseEntity.ok(inventoryService.findById(id));
    }

    @GetMapping("/car/vin/{vin}")
    public ResponseEntity<CarView> findByVin(@PathVariable String vin) {
        return ResponseEntity.ok(inventoryService.findByVin(vin));
    }

    @PostMapping("/car")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<CreateCarResponse> createCar(@RequestBody CreateCarRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(inventoryService.createCar(request));
    }

    @PutMapping("/car/id/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<CarView> updateCar(@PathVariable UUID id, @RequestBody CreateCarRequest request) {
        return ResponseEntity.ok(inventoryService.updateCar(id, request));
    }

    @DeleteMapping("/car/id/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Void> deleteCar(@PathVariable UUID id) {
        inventoryService.deleteCar(id);
        return ResponseEntity.noContent().build();
    }
}
