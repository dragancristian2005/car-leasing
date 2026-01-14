package com.carleasing.appointment.exception;

public class AppointmentAlreadyExists extends RuntimeException {
    public AppointmentAlreadyExists(String message) {
        super(message);
    }
}
