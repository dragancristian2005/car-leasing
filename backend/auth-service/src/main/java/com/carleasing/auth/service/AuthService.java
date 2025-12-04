package com.carleasing.auth.service;

import com.carleasing.auth.dto.AuthResponse;
import com.carleasing.auth.dto.LoginRequest;
import com.carleasing.auth.dto.RegisterRequest;
import com.carleasing.auth.exception.InvalidCredentialsException;
import com.carleasing.auth.exception.UserAlreadyExistsException;
import com.carleasing.auth.model.User;
import com.carleasing.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthResponse register(RegisterRequest request) {
        if(userRepository.findByEmail(request.email()).isPresent()) {
            throw new UserAlreadyExistsException("A user with this email already exists");
        }

        var user = User.builder()
                .email(request.email())
                .password(passwordEncoder.encode(request.password()))
                .username(request.username())
                .firstName(request.firstName())
                .lastName(request.lastName())
                .role(request.role())
                .build();

        User createdUser = userRepository.save(user);
        String token = jwtService.generateToken(createdUser);
        return new AuthResponse(token);
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));
        if(!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        String token = jwtService.generateToken(user);

        return new AuthResponse(token);
    }
}
