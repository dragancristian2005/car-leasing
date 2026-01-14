package com.carleasing.appointment.dto;

import com.carleasing.common.model.AppointmentType;

import java.util.UUID;

public record CreateAppointmentRequest(
        String firstName,
        String lastName,
        String email,
        String phone,
        UUID carId,
        AppointmentType type,
        String appointmentDate,
        String notes,
        UUID userId
) {
}
