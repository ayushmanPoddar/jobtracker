package com.ayushman.jobtracker.service;

import com.ayushman.jobtracker.dto.JobApplicationRequestDTO;
import com.ayushman.jobtracker.dto.JobApplicationResponseDTO;
import com.ayushman.jobtracker.entity.JobApplication;
import com.ayushman.jobtracker.entity.User;
import com.ayushman.jobtracker.repository.JobApplicationRepository;
import com.ayushman.jobtracker.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import com.ayushman.jobtracker.exception.custom.JobApplicationNotFoundException;
import java.util.List;

@Service
public class JobApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    private final UserRepository userRepository;

    public JobApplicationService(JobApplicationRepository jobApplicationRepository,
                                 UserRepository userRepository) {
        this.jobApplicationRepository = jobApplicationRepository;
        this.userRepository = userRepository;
    }

    public JobApplicationResponseDTO createJobApplication(JobApplicationRequestDTO request) {

        User user = getCurrentUser();

        JobApplication jobApplication = new JobApplication();

        jobApplication.setCompany(request.getCompany());
        jobApplication.setRole(request.getRole());
        jobApplication.setStatus(request.getStatus());
        jobApplication.setAppliedDate(request.getAppliedDate());
        jobApplication.setJobDescription(request.getJobDescription());
        jobApplication.setNotes(request.getNotes());

        jobApplication.setUser(user);

        JobApplication savedApplication =
                jobApplicationRepository.save(jobApplication);

        return convertToResponseDTO(savedApplication);
    }

    public List<JobApplicationResponseDTO> getAllJobApplications() {

        User user = getCurrentUser();

        return jobApplicationRepository.findByUser(user)
                .stream()
                .map(this::convertToResponseDTO)
                .toList();
    }

    public JobApplicationResponseDTO getJobApplicationById(Long id) {

        User user = getCurrentUser();

        JobApplication jobApplication =
                jobApplicationRepository.findByIdAndUser(id, user)
                        .orElseThrow(() ->
                                new JobApplicationNotFoundException("Job application not found"));

        return convertToResponseDTO(jobApplication);
    }

    public JobApplicationResponseDTO updateJobApplication(
            Long id,
            JobApplicationRequestDTO request) {

        User user = getCurrentUser();

        JobApplication jobApplication =
                jobApplicationRepository.findByIdAndUser(id, user)
                        .orElseThrow(() ->
                                new JobApplicationNotFoundException("Job application not found"));

        jobApplication.setCompany(request.getCompany());
        jobApplication.setRole(request.getRole());
        jobApplication.setStatus(request.getStatus());
        jobApplication.setAppliedDate(request.getAppliedDate());
        jobApplication.setJobDescription(request.getJobDescription());
        jobApplication.setNotes(request.getNotes());

        JobApplication updatedApplication =
                jobApplicationRepository.save(jobApplication);

        return convertToResponseDTO(updatedApplication);
    }

    public void deleteJobApplication(Long id) {

        User user = getCurrentUser();

        JobApplication jobApplication =
                jobApplicationRepository.findByIdAndUser(id, user)
                        .orElseThrow(() ->
                                new JobApplicationNotFoundException("Job application not found"));

        jobApplicationRepository.delete(jobApplication);
    }

    private User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    private JobApplicationResponseDTO convertToResponseDTO(
            JobApplication jobApplication) {

        return new JobApplicationResponseDTO(
                jobApplication.getId(),
                jobApplication.getCompany(),
                jobApplication.getRole(),
                jobApplication.getStatus(),
                jobApplication.getAppliedDate(),
                jobApplication.getJobDescription(),
                jobApplication.getNotes()
        );
    }
}