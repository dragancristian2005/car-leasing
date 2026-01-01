package com.carleasing.common.model;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum AcquisitionType {
    PURCHASE("Purchase"),
    LEASE("Lease");

    private final String value;
}
