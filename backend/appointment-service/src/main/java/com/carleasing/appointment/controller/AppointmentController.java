package com.carleasing.appointment.controller;

import com.carleasing.appointment.dto.CreateAppointmentRequest;
import com.carleasing.appointment.dto.CreateAppointmentResponse;
import com.carleasing.appointment.model.Appointment;
import com.carleasing.appointment.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/appointment")
@RequiredArgsConstructor
public class AppointmentController {
    private final AppointmentService appointmentService;

    @GetMapping("/getAll")
    public ResponseEntity<List<Appointment>> getAllAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }

    @GetMapping("/history")
    public ResponseEntity<List<Appointment>> getAppointmentHistory() {
        return ResponseEntity.ok(appointmentService.getAppointmentHistory());
    }

    @PostMapping("/create")
    public ResponseEntity<CreateAppointmentResponse> createAppointment(@RequestBody CreateAppointmentRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(appointmentService.createAppointment(request));
    }
}
