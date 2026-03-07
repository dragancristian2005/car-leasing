package com.carleasing.appointment.mapper;

import com.carleasing.appointment.dto.AppointmentView;
import com.carleasing.appointment.dto.CreateAppointmentRequest;
import com.carleasing.appointment.model.Appointment;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface AppointmentMapper {
    @Mapping(target = "id", ignore = true)
    Appointment toEntity(CreateAppointmentRequest request);
    AppointmentView toView(Appointment appointment);
}
