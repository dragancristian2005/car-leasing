package com.carleasing.appointment.service;

import com.carleasing.appointment.dto.AppointmentView;
import com.carleasing.appointment.dto.CreateAppointmentRequest;
import com.carleasing.appointment.dto.CreateAppointmentResponse;
import com.carleasing.appointment.exception.AppointmentAlreadyExists;
import com.carleasing.appointment.mapper.AppointmentMapper;
import com.carleasing.appointment.model.Appointment;
import com.carleasing.appointment.repository.AppointmentRepository;
import com.carleasing.common.model.AppointmentType;
import jakarta.servlet.http.HttpServletRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AppointmentServiceTest {

    @Mock
    private AppointmentRepository appointmentRepository;
    @Mock
    private AppointmentMapper appointmentMapper;
    @Mock
    private HttpServletRequest httpServletRequest;
    @Mock
    private SecurityContext securityContext;
    @Mock
    private Authentication authentication;

    @InjectMocks
    private AppointmentService appointmentService;

    private CreateAppointmentRequest request;
    private Appointment appointment;
    private AppointmentView appointmentView;
    private UUID carId;
    private UUID userId;

    @BeforeEach
    void setUp() {
        carId = UUID.randomUUID();
        userId = UUID.randomUUID();
        request = new CreateAppointmentRequest(
                "John",
                "Doe",
                "test@example.com",
                "1234567890",
                carId,
                AppointmentType.TEST_DRIVE,
                "2023-12-01T10:00:00",
                "Notes",
                userId
        );

        appointment = new Appointment();
        appointment.setId(UUID.randomUUID());
        appointment.setEmail("test@example.com");

        appointmentView = new AppointmentView(
                appointment.getId(),
                "John",
                "Doe",
                "test@example.com",
                "1234567890",
                AppointmentType.TEST_DRIVE,
                "Notes"
        );
    }

    @Test
    void createAppointment_ShouldReturnResponse_WhenValid() {
        when(appointmentRepository.existsByAppointmentDate(request.appointmentDate())).thenReturn(false);
        when(appointmentMapper.toEntity(request)).thenReturn(appointment);
        when(appointmentRepository.save(any(Appointment.class))).thenReturn(appointment);
        when(appointmentMapper.toView(appointment)).thenReturn(appointmentView);

        // Mock Security Context
        SecurityContextHolder.setContext(securityContext);
        when(securityContext.getAuthentication()).thenReturn(authentication);
        when(authentication.isAuthenticated()).thenReturn(true);
        when(authentication.getPrincipal()).thenReturn("user");
        when(httpServletRequest.getAttribute("userId")).thenReturn(UUID.randomUUID().toString());

        CreateAppointmentResponse response = appointmentService.createAppointment(request);

        assertNotNull(response);
        verify(appointmentRepository).save(any(Appointment.class));
    }

    @Test
    void createAppointment_ShouldThrowException_WhenDateTaken() {
        when(appointmentRepository.existsByAppointmentDate(request.appointmentDate())).thenReturn(true);

        assertThrows(AppointmentAlreadyExists.class, () -> appointmentService.createAppointment(request));
        verify(appointmentRepository, never()).save(any(Appointment.class));
    }

    @Test
    void createAppointment_ShouldThrowException_WhenTestDriveWithoutCarId() {
        CreateAppointmentRequest invalidRequest = new CreateAppointmentRequest(
                "John",
                "Doe",
                "test@example.com",
                "1234567890",
                null,
                AppointmentType.TEST_DRIVE,
                "2023-12-01T10:00:00",
                "Notes",
                userId
        );
        
        when(appointmentRepository.existsByAppointmentDate(invalidRequest.appointmentDate())).thenReturn(false);
        when(appointmentMapper.toEntity(invalidRequest)).thenReturn(new Appointment());

        assertThrows(IllegalArgumentException.class, () -> appointmentService.createAppointment(invalidRequest));
    }
}
