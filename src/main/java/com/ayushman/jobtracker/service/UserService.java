package com.ayushman.jobtracker.service;

import com.ayushman.jobtracker.dto.RegisterRequestDTO;
import com.ayushman.jobtracker.dto.UserResponseDTO;
import com.ayushman.jobtracker.exception.custom.EmailAlreadyExistsException;
import com.ayushman.jobtracker.repository.UserRepository;
import com.ayushman.jobtracker.entity.User;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,PasswordEncoder passwordEncoder){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }
    public UserResponseDTO registerUser (RegisterRequestDTO request){
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException("Email already registered.");
        }
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setCreatedAt(LocalDateTime.now());

        User savedUser = userRepository.save(user);

        UserResponseDTO response= new UserResponseDTO(
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail()
        );
        return response;
    }
}
