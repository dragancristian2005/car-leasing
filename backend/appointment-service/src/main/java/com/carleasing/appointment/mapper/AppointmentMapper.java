package com.carleasing.appointment.mapper;

import com.carleasing.appointment.dto.AppointmentView;
import com.carleasing.appointment.dto.CreateAppointmentRequest;
import com.carleasing.appointment.model.Appointment;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AppointmentMapper {
    Appointment toEntity(CreateAppointmentRequest request);
    AppointmentView toView(Appointment appointment);
}
