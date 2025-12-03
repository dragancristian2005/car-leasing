package com.carleasing.inventory.dto;

public record CreateCarRequest(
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
) {
}
