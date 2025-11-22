package com.carleasing.auth.dto;

import com.carleasing.common.model.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record RegisterRequest (
    @Email(message = "Email must be valid")
    @NotBlank(message="Email is required")
    String email,

    @NotBlank(message = "Password is required")
    String password,

    @NotNull(message = "Role is required")
    Role role
) {}
