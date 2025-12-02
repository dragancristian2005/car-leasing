package com.carleasing.customer.controller;

import com.carleasing.customer.dto.CarView;
import com.carleasing.customer.service.CustomerService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("api/customer")
@RequiredArgsConstructor
public class CustomerController {
    private final CustomerService customerService;

    @GetMapping("/find/id/{id}")
    public CarView findById(@PathVariable UUID id) {
        return customerService.findById(id);
    }

    @GetMapping("/find/vin/{vin}")
    public CarView findByVin(@PathVariable String vin) {
        return customerService.findByVin(vin);
    }
}
