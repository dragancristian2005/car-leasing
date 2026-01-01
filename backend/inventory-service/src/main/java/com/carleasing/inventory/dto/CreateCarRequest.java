package com.carleasing.inventory.dto;

import com.carleasing.common.model.AcquisitionType;
import com.carleasing.common.model.Fuel;
import com.carleasing.common.model.Transmission;

public record CreateCarRequest(
        String vin,
        String brand,
        String model,
        String type,
        Transmission transmission,
        Integer weight,
        Fuel fuel,
        AcquisitionType acquisition_type,
        String color,
        Double price,
        Integer mileage,
        Integer year,
        Integer hp,
        Integer maxSpeed,
        Integer maxCapacity
) {
}
