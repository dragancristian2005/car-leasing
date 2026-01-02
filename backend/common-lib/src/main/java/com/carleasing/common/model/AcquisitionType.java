package com.carleasing.common.model;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum AcquisitionType {
    PURCHASE("PURCHASE"),
    LEASE("LEASE");

    private final String value;
}
