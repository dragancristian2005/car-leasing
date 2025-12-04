package com.carleasing.inventory.dto;

import java.util.UUID;

public record CarView (
        UUID id,
        String vin,
        String brand,
        String model,
        String color,
        Double price,
        Integer mileage,
        Integer year,
        Integer hp,
        Integer maxSpeed,
        Integer maxCapacity
) {}
