package com.carleasing.auth.dto;

import com.carleasing.common.model.Role;
import java.util.UUID;

public record UserView(
        UUID id,
        String email,
        String username,
        String firstName,
        String lastName,
        Role role
) {}
