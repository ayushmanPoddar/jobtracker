package com.ayushman.jobtracker.dto;

import com.ayushman.jobtracker.entity.JobStatus;

import java.time.LocalDate;

public class JobApplicationResponseDTO {
//Why exclude user?
//Because the user is already known from authentication.
    private Long id;
    private String company;
    private String role;
    private JobStatus status;
    private LocalDate appliedDate;
    private String jobDescription;
    private String notes;

    public JobApplicationResponseDTO() {

    }

    public JobApplicationResponseDTO(Long id, String company, String role,
                                     JobStatus status, LocalDate appliedDate,
                                     String jobDescription, String notes) {
        this.id = id;
        this.company = company;
        this.role = role;
        this.status = status;
        this.appliedDate = appliedDate;
        this.jobDescription = jobDescription;
        this.notes = notes;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public JobStatus getStatus() {
        return status;
    }

    public void setStatus(JobStatus status) {
        this.status = status;
    }

    public LocalDate getAppliedDate() {
        return appliedDate;
    }

    public void setAppliedDate(LocalDate appliedDate) {
        this.appliedDate = appliedDate;
    }

    public String getJobDescription() {
        return jobDescription;
    }

    public void setJobDescription(String jobDescription) {
        this.jobDescription = jobDescription;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}