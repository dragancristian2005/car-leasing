package com.carleasing.inventory.exception;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.Instant;

@RestControllerAdvice
public class GlobalExceptionHandler {
    private ResponseEntity<ErrorResponse> build(HttpStatus status, String message, HttpServletRequest request) {
        ErrorResponse body = new ErrorResponse(
                Instant.now(),
                status.value(),
                status.getReasonPhrase(),
                message,
                request != null ? request.getRequestURI() : null
        );
        return ResponseEntity.status(status).body(body);
    }

    @ExceptionHandler(CarNotFoundException.class)
    public ResponseEntity<ErrorResponse> carNotFoundException(CarNotFoundException ex, HttpServletRequest request) {
        // Error 404
        return build(HttpStatus.NOT_FOUND, ex.getMessage(), request);
    }

    @ExceptionHandler(CarAlreadyExists.class)
    public ResponseEntity<ErrorResponse> carAlreadyExists(CarAlreadyExists ex, HttpServletRequest request) {
        // Error 409
        return build(HttpStatus.CONFLICT, ex.getMessage(), request);
    }
}
