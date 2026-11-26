package com.ayushman.jobtracker.controller;

import com.ayushman.jobtracker.dto.JobApplicationRequestDTO;
import com.ayushman.jobtracker.dto.JobApplicationResponseDTO;
import com.ayushman.jobtracker.service.JobApplicationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import com.ayushman.jobtracker.service.AiService;
import org.springframework.http.MediaType;

import java.util.List;

@RestController
@RequestMapping("/applications")
public class JobApplicationController {

    private final JobApplicationService jobApplicationService;
    private final AiService aiService;


    public JobApplicationController(
            JobApplicationService jobApplicationService,
            AiService aiService) {

        this.jobApplicationService = jobApplicationService;
        this.aiService = aiService;
    }

    // CRUD #1 — POST
    @PostMapping
    public ResponseEntity<JobApplicationResponseDTO> createJobApplication(
            @Valid @RequestBody JobApplicationRequestDTO request) {

        JobApplicationResponseDTO savedJobApplication =
                jobApplicationService.createJobApplication(request);

        return ResponseEntity.ok(savedJobApplication);
    }

    // CRUD #2 — GET ALL
    @GetMapping
    public ResponseEntity<List<JobApplicationResponseDTO>> getAllJobApplications() {

        List<JobApplicationResponseDTO> applications =
                jobApplicationService.getAllJobApplications();

        return ResponseEntity.ok(applications);
    }

    // CRUD #3 — GET ONE
    @GetMapping("/{id}")
    public ResponseEntity<JobApplicationResponseDTO> getJobApplicationById(
            @PathVariable Long id) {

        JobApplicationResponseDTO application =
                jobApplicationService.getJobApplicationById(id);

        return ResponseEntity.ok(application);
    }

    // CRUD #4 — PUT
    @PutMapping("/{id}")
    public ResponseEntity<JobApplicationResponseDTO> updateJobApplication(
            @PathVariable Long id,
            @Valid @RequestBody JobApplicationRequestDTO request) {

        JobApplicationResponseDTO updatedApplication =
                jobApplicationService.updateJobApplication(id, request);

        return ResponseEntity.ok(updatedApplication);
    }

    // CRUD #5 — DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJobApplication(
            @PathVariable Long id) {

        jobApplicationService.deleteJobApplication(id);

        return ResponseEntity.noContent().build();
    }
// AI ANALYSIS
    @PostMapping("/{id}/analyze")
    public ResponseEntity<String> analyzeJobApplication(
            @PathVariable Long id) {

        // Get the application belonging to the logged-in user
        JobApplicationResponseDTO app =
                jobApplicationService.getJobApplicationById(id);

        // Check whether job description exists
        if (app.getJobDescription() == null ||
                app.getJobDescription().isBlank()) {

            return ResponseEntity.badRequest()
                    .body("Add a job description first.");
        }

        // Send job details to Gemini
        String result = aiService.analyze(
                app.getCompany(),
                app.getRole(),
                app.getJobDescription()
        );

        // Return AI analysis as JSON
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_JSON)
                .body(result);
    }


}