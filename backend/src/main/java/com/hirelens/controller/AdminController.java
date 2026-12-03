package com.hirelens.controller;

import com.hirelens.dto.AuthDtos;
import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.dto.ProfileDtos;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.Role;
import com.hirelens.service.AdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@Tag(name = "Administration")
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/dashboard")
    @Operation(summary = "Platform-wide dashboard metrics")
    public DashboardDtos.AdminDashboardResponse dashboard() {
        return adminService.dashboard();
    }

    @GetMapping("/analytics")
    @Operation(summary = "Platform growth, funnel and skill analytics")
    public DashboardDtos.AdminAnalyticsResponse analytics() {
        return adminService.analytics();
    }

    @GetMapping("/users")
    @Operation(summary = "Search and filter all users")
    public PageResponse<AuthDtos.UserSummary> users(
            @RequestParam(required = false) Role role,
            @RequestParam(required = false) Boolean active,
            @RequestParam(required = false) String query,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return adminService.listUsers(role, active, query, page, size);
    }

    @PatchMapping("/users/{id}/status")
    @Operation(summary = "Activate or deactivate a user")
    public AuthDtos.UserSummary updateUserStatus(@PathVariable Long id,
                                                 @Valid @RequestBody ProfileDtos.UserStatusRequest request) {
        return adminService.setUserActive(id, request.active());
    }

    @GetMapping("/jobs")
    @Operation(summary = "Search and filter all jobs")
    public PageResponse<JobDtos.JobSummaryResponse> jobs(
            @RequestParam(required = false) JobStatus status,
            @RequestParam(required = false) String query,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return adminService.listJobs(status, query, page, size);
    }

    @PatchMapping("/jobs/{id}/status")
    @Operation(summary = "Moderate a job's status")
    public JobDtos.JobSummaryResponse updateJobStatus(@PathVariable Long id,
                                                      @Valid @RequestBody JobDtos.JobStatusRequest request) {
        return adminService.setJobStatus(id, request.status());
    }
}
