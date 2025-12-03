package com.carleasing.inventory.exception;

public class CarAlreadyExists extends RuntimeException {
    public CarAlreadyExists(String message) {
        super(message);
    }
}
