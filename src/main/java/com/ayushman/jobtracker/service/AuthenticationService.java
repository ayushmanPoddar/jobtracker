package com.ayushman.jobtracker.service;

import com.ayushman.jobtracker.dto.AuthResponseDTO;
import com.ayushman.jobtracker.dto.LoginRequestDTO;
import com.ayushman.jobtracker.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.stereotype.Service;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

@Service
public class AuthenticationService {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthenticationService(AuthenticationManager authenticationManager,
                                 JwtService jwtService) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    public AuthResponseDTO login(LoginRequestDTO request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        String token =
                jwtService.generateToken(
                        request.getEmail()
                );
        return new AuthResponseDTO(
                token,
                "Bearer"
        );
    }
}
