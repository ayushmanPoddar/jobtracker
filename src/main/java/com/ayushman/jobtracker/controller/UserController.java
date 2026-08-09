package com.ayushman.jobtracker.controller;

import com.ayushman.jobtracker.dto.RegisterRequestDTO;
import com.ayushman.jobtracker.dto.UserResponseDTO;
import com.ayushman.jobtracker.service.UserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
//Our application communicates over HTTP( Hypertext Transfer Protocol ) using JSON
//This class receives HTTP requests and returns JSON responses.

@RestController // this class handles http requests
@RequestMapping("/auth")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }
    @PostMapping("/register")
    public UserResponseDTO registerUser( @Valid @RequestBody RegisterRequestDTO request){
        return userService.registerUser(request);  // here 'response' comes from UserService ('response' is a UserResponseDTO object)
    }
}
