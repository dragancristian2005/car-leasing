package com.carleasing.auth.exception;

/**
 * Thrown when trying to register a user with an email that already exists.
 */
public class UserAlreadyExistsException extends RuntimeException {
    public UserAlreadyExistsException(String message) {
        super(message);
    }
}
