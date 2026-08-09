package com.ayushman.jobtracker.controller;

import com.ayushman.jobtracker.dto.AuthResponseDTO;
import com.ayushman.jobtracker.dto.LoginRequestDTO;
import com.ayushman.jobtracker.service.AuthenticationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthenticationService authenticationService;

    public AuthController(AuthenticationService authenticationService) {
        this.authenticationService = authenticationService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> login(@Valid @RequestBody LoginRequestDTO request) {

        AuthResponseDTO response = authenticationService.login(request);

        return ResponseEntity.ok(response);
    }
}
