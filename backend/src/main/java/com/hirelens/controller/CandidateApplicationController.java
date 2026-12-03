package com.hirelens.controller;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.service.CandidateJobService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/candidate/applications")
@RequiredArgsConstructor
@Tag(name = "Candidate Applications")
public class CandidateApplicationController {

    private final CandidateJobService candidateJobService;

    @PostMapping
    @Operation(summary = "Apply to an open job with one of the candidate's resumes")
    public ResponseEntity<ApplicationDtos.ApplicationResponse> apply(
            @Valid @RequestBody ApplicationDtos.ApplyRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(candidateJobService.apply(request));
    }

    @GetMapping
    @Operation(summary = "List the signed-in candidate's applications")
    public PageResponse<ApplicationDtos.ApplicationResponse> applications(
            @RequestParam(required = false) ApplicationStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return candidateJobService.myApplications(status, page, size);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get one of the candidate's applications")
    public ApplicationDtos.ApplicationResponse application(@PathVariable Long id) {
        return candidateJobService.getMyApplication(id);
    }

    @PatchMapping("/{id}/withdraw")
    @Operation(summary = "Withdraw an application")
    public ApplicationDtos.ApplicationResponse withdraw(@PathVariable Long id) {
        return candidateJobService.withdraw(id);
    }
}
