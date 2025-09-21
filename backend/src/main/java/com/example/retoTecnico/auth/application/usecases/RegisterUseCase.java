package com.example.retoTecnico.auth.application.usecases;

import com.example.retoTecnico.auth.application.dto.AuthResponseDto;
import com.example.retoTecnico.auth.application.dto.RegisterRequestDto;
import com.example.retoTecnico.auth.application.services.JwtService;
import com.example.retoTecnico.auth.domain.entities.User;
import com.example.retoTecnico.auth.infrastructure.repositories.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class RegisterUseCase {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public RegisterUseCase(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponseDto execute(RegisterRequestDto request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        user = userRepository.save(user);

        String token = jwtService.generateToken(user.getUsername());

        return new AuthResponseDto(token, user.getUsername(), "User registered successfully");
    }
}