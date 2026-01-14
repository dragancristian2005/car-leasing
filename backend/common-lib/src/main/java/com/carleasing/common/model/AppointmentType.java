package com.carleasing.common.model;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum AppointmentType {
    TEST_DRIVE("test-drive"),
    SERVICE("service"),
    CONSULTATION("consultation"),
    FINANCE("finance");

    private final String value;
}
