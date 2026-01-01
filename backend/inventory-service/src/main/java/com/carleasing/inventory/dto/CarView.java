package com.carleasing.inventory.dto;

import com.carleasing.common.model.AcquisitionType;
import com.carleasing.common.model.Fuel;
import com.carleasing.common.model.Transmission;

import java.util.UUID;

public record CarView (
        UUID id,
        String vin,
        String brand,
        String type,
        Transmission transmission,
        Integer weight,
        Fuel fuel,
        AcquisitionType acquisition_type,
        String model,
        String color,
        Double price,
        Integer mileage,
        Integer year,
        Integer hp,
        Integer maxSpeed,
        Integer maxCapacity
) {}
