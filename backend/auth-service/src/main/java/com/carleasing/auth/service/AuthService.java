package com.carleasing.auth.service;

import com.carleasing.auth.dto.AuthResponse;
import com.carleasing.auth.dto.LoginRequest;
import com.carleasing.auth.dto.RegisterRequest;
import com.carleasing.auth.dto.UserView;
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

    private UserView toView(User user) {
        return new UserView(user.getId(), user.getEmail(), user.getUsername(), user.getFirstName(), user.getLastName(), user.getRole());
    }

    public UserView register(RegisterRequest request) {
        if(userRepository.findByEmail(request.email()).isPresent()) {
            throw new UserAlreadyExistsException("A user with this email already exists");
        }

        var user = User.builder()
                .email(request.email())
                .password(passwordEncoder.encode(request.password()))
                .username(request.username())
                .firstName(request.firstName())
                .lastName(request.lastName())
                .build();
        User createdUser = userRepository.save(user);
        return toView(createdUser);
    }

    public AuthResponse login(LoginRequest request) {
        var user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));
        if(!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        var token = jwtService.generateToken(user);

        return new AuthResponse(token);
    }
}
