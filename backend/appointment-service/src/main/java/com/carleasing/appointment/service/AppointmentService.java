package com.carleasing.appointment.service;

import com.carleasing.appointment.dto.CreateAppointmentRequest;
import com.carleasing.appointment.dto.CreateAppointmentResponse;
import com.carleasing.appointment.exception.AppointmentAlreadyExists;
import com.carleasing.appointment.mapper.AppointmentMapper;
import com.carleasing.appointment.model.Appointment;
import com.carleasing.appointment.repository.AppointmentRepository;
import com.carleasing.common.model.AppointmentType;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AppointmentService {
    private final AppointmentRepository appointmentRepository;
    private final AppointmentMapper appointmentMapper;
    private final HttpServletRequest httpServletRequest;

    @Value("${jwt.secret}")
    private String jwtSecret;

    public CreateAppointmentResponse createAppointment(CreateAppointmentRequest request){
        if(appointmentRepository.existsByAppointmentDate(request.appointmentDate())) {
            throw new AppointmentAlreadyExists("Appointment already exists!");
        }

        Appointment appointmentEntity = appointmentMapper.toEntity(request);

        if (request.type() == AppointmentType.TEST_DRIVE) {
            if (request.carId() == null) {
                throw new IllegalArgumentException("Car ID is required for TEST_DRIVE appointments.");
            }
            appointmentEntity.setCarId(request.carId());
        } else {
            appointmentEntity.setCarId(null);
        }

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if(authentication!= null && authentication.isAuthenticated() && !"anonymousUser".equals(authentication.getPrincipal())) {
            String userIdString = (String) httpServletRequest.getAttribute("userId");
            if (userIdString != null) {
                appointmentEntity.setUserId(UUID.fromString(userIdString));
            }
        }

        Appointment savedAppointment = appointmentRepository.save(appointmentEntity);

        return new CreateAppointmentResponse(appointmentMapper.toView(savedAppointment));
    }

    public List<Appointment> getAppointmentHistory() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if(authentication == null || !authentication.isAuthenticated() ) {
            throw new RuntimeException("User must be logged in to view history");
        }

        String userIdString = (String) httpServletRequest.getAttribute("userId");
        if (userIdString == null) {
             throw new RuntimeException("User ID not found in request");
        }

        UUID userId = UUID.fromString(userIdString);
        return appointmentRepository.findAllByUserId(userId);
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }
}
