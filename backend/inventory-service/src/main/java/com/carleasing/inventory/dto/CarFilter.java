package com.carleasing.inventory.dto;

import com.carleasing.common.model.AcquisitionType;

public record CarFilter(
    String make,
    Double minPrice,
    Double maxPrice,
    AcquisitionType acquisitionType,
    Integer minHp
) {
}
