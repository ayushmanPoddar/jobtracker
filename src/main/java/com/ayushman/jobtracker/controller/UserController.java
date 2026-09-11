package com.ayushman.jobtracker.controller;

import com.ayushman.jobtracker.dto.AuthResponseDTO;
import com.ayushman.jobtracker.dto.RegisterRequestDTO;
import com.ayushman.jobtracker.service.AuthenticationService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class UserController {

    private final AuthenticationService authenticationService;

    public UserController(AuthenticationService authenticationService) {
        this.authenticationService = authenticationService;
    }

    @PostMapping("/register")
    public AuthResponseDTO registerUser(
            @Valid @RequestBody RegisterRequestDTO request
    ) {
        return authenticationService.register(request);
    }
}