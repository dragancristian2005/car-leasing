package com.carleasing.common.model;

import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum AppointmentType {
    TEST_DRIVE("test-drive"),
    SERVICE("service"),
    CONSULTATION("consultation"),
    FINANCE("finance");

    @JsonValue
    private final String value;
}
