package com.carleasing.appointment.dto;

import com.carleasing.common.model.AppointmentType;

import java.util.UUID;

public record AppointmentView(
        UUID id,
        String firstName,
        String lastName,
        String email,
        String phone,
        AppointmentType type,
        String notes
) {
}
