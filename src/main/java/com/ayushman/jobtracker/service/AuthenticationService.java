package com.ayushman.jobtracker.service;

import com.ayushman.jobtracker.dto.AuthResponseDTO;
import com.ayushman.jobtracker.dto.LoginRequestDTO;
import com.ayushman.jobtracker.dto.RegisterRequestDTO;
import com.ayushman.jobtracker.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.stereotype.Service;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

@Service
public class AuthenticationService {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserService userService;

    public AuthenticationService(
            AuthenticationManager authenticationManager,
            JwtService jwtService,
            UserService userService
    ) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.userService = userService;
    }

    public AuthResponseDTO login(LoginRequestDTO request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        String token = jwtService.generateToken(
                request.getEmail()
        );

        return new AuthResponseDTO(
                token,
                "Bearer"
        );
    }

    public AuthResponseDTO register(RegisterRequestDTO request) {

        // Create the user
        userService.registerUser(request);

        // Immediately generate JWT
        String token = jwtService.generateToken(
                request.getEmail()
        );

        return new AuthResponseDTO(
                token,
                "Bearer"
        );
    }
}