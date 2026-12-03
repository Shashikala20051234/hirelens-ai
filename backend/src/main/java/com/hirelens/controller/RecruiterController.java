package com.hirelens.controller;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.dto.ProfileDtos;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.entity.JobStatus;
import com.hirelens.service.JobService;
import com.hirelens.service.ProfileService;
import com.hirelens.service.RecruiterDashboardService;
import com.hirelens.service.ResumeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequestMapping("/api/recruiter")
@RequiredArgsConstructor
@Tag(name = "Recruiter")
public class RecruiterController {

    private final ProfileService profileService;
    private final JobService jobService;
    private final ResumeService resumeService;
    private final RecruiterDashboardService dashboardService;

    @GetMapping("/profile")
    @Operation(summary = "Get recruiter and company profile")
    public ProfileDtos.RecruiterProfileResponse profile() {
        return profileService.getRecruiterProfile();
    }

    @PutMapping("/profile")
    @Operation(summary = "Update recruiter and company profile")
    public ProfileDtos.RecruiterProfileResponse updateProfile(
            @Valid @RequestBody ProfileDtos.RecruiterProfileRequest request) {
        return profileService.updateRecruiterProfile(request);
    }

    @PostMapping("/jobs")
    @Operation(summary = "Create a job owned by the signed-in recruiter")
    public ResponseEntity<JobDtos.JobDetailResponse> createJob(
            @Valid @RequestBody JobDtos.JobRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(jobService.createJob(request));
    }

    @GetMapping("/jobs")
    @Operation(summary = "List the recruiter's jobs")
    public PageResponse<JobDtos.JobSummaryResponse> jobs(
            @RequestParam(required = false) JobStatus status,
            @RequestParam(required = false) String query,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return jobService.listMyJobs(status, query, page, size);
    }

    @GetMapping("/jobs/{id}")
    @Operation(summary = "Get one of the recruiter's jobs")
    public JobDtos.JobDetailResponse job(@PathVariable Long id) {
        return jobService.getMyJob(id);
    }

    @PutMapping("/jobs/{id}")
    @Operation(summary = "Update a job owned by the recruiter")
    public JobDtos.JobDetailResponse updateJob(@PathVariable Long id,
                                               @Valid @RequestBody JobDtos.JobRequest request) {
        return jobService.updateJob(id, request);
    }

    @PatchMapping("/jobs/{id}/status")
    @Operation(summary = "Open or close a job")
    public JobDtos.JobDetailResponse updateJobStatus(@PathVariable Long id,
                                                     @Valid @RequestBody JobDtos.JobStatusRequest request) {
        return jobService.updateStatus(id, request.status());
    }

    @DeleteMapping("/jobs/{id}")
    @Operation(summary = "Delete a job with no applications")
    public ResponseEntity<Void> deleteJob(@PathVariable Long id) {
        jobService.deleteJob(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/jobs/{id}/applicants")
    @Operation(summary = "List, filter and sort applicants for a job")
    public PageResponse<ApplicationDtos.ApplicationResponse> applicants(
            @PathVariable Long id,
            @RequestParam(required = false) ApplicationStatus status,
            @RequestParam(required = false) BigDecimal minScore,
            @RequestParam(defaultValue = "newest") String sort,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return jobService.listApplicants(id, status, minScore, sort, page, size);
    }

    @GetMapping("/jobs/{id}/rankings")
    @Operation(summary = "Rank applicants by the stored matching score")
    public List<ApplicationDtos.ApplicationResponse> rankings(@PathVariable Long id) {
        return jobService.getRankings(id);
    }

    @GetMapping("/applications/{id}")
    @Operation(summary = "Review an applicant for one of the recruiter's jobs")
    public ApplicationDtos.ApplicationResponse application(@PathVariable Long id) {
        return jobService.getApplication(id);
    }

    @PatchMapping("/applications/{id}/status")
    @Operation(summary = "Update an application status and optional recruiter note")
    public ApplicationDtos.ApplicationStatusUpdateResponse updateApplication(
            @PathVariable Long id,
            @Valid @RequestBody ApplicationDtos.StatusUpdateRequest request) {
        return jobService.updateApplicationStatus(id, request);
    }

    @GetMapping("/resumes/{id}/download")
    @Operation(summary = "Download a resume submitted to one of the recruiter's jobs")
    public ResponseEntity<Resource> downloadResume(@PathVariable Long id) {
        ResumeService.ResumeDownload download = resumeService.downloadForRecruiter(id);
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(download.contentType()))
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.attachment()
                                .filename(download.filename(), StandardCharsets.UTF_8)
                                .build().toString())
                .body(download.resource());
    }

    @GetMapping("/candidates/{id}/photo")
    @Operation(summary = "Fetch the photo of a candidate who applied to the recruiter")
    public ResponseEntity<Resource> candidatePhoto(@PathVariable Long id) {
        ProfileService.CandidatePhoto photo = profileService.loadCandidatePhotoForRecruiter(id);
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(photo.contentType()))
                .body(photo.resource());
    }

    @GetMapping("/dashboard")
    @Operation(summary = "Recruiter dashboard metrics from live data")
    public DashboardDtos.RecruiterDashboardResponse dashboard() {
        return dashboardService.dashboard();
    }

    @GetMapping("/analytics")
    @Operation(summary = "Recruiter funnel and skill analytics")
    public DashboardDtos.RecruiterAnalyticsResponse analytics() {
        return dashboardService.analytics();
    }
}
