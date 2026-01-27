package com.carleasing.auth.config;

import com.carleasing.auth.repository.UserRepository;
import com.carleasing.common.model.Role;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import java.util.Collections;

@Configuration
@RequiredArgsConstructor
public class ApplicationConfig {

    private final UserRepository userRepository;

    @Bean
    public UserDetailsService userDetailsService() {
        return username -> userRepository.findByEmail(username)
                .map(user -> {
                    Role role = user.getRole();
                    String roleName = (role != null) ? role.name() : "CUSTOMER"; // Default fallback
                    return new org.springframework.security.core.userdetails.User(
                            user.getEmail(),
                            user.getPassword(),
                            Collections.singletonList(new SimpleGrantedAuthority(roleName))
                    );
                })
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
    }
}
