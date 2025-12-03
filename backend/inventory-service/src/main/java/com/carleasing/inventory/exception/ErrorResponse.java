package com.carleasing.inventory.exception;

import java.time.Instant;

/**
 * Standard API error response body.
 */
public record ErrorResponse(
        Instant timestamp,
        int status,
        String error,
        String message,
        String path
) {}