package com.carleasing.appointment.repository;

import com.carleasing.appointment.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AppointmentRepository extends JpaRepository<Appointment, UUID> {
    Optional<Appointment> findByEmail(String email);
    List<Appointment> findAllByUserId(UUID userId);
    boolean existsByAppointmentDate(String appointmentDate);
}
