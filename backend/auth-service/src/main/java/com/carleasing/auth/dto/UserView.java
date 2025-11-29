package com.carleasing.auth.dto;

import com.carleasing.common.model.Role;

public record UserView(
        Long id,
        String email,
        String username,
        String firstName,
        String lastName,
        Role role
) {}
