package com.hirelens.controller;

import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.dto.ProfileDtos;
import com.hirelens.dto.ResumeDtos;
import com.hirelens.service.CandidateDashboardService;
import com.hirelens.service.CandidateJobService;
import com.hirelens.service.ProfileService;
import com.hirelens.service.ResumeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequestMapping("/api/candidate")
@RequiredArgsConstructor
@Tag(name = "Candidate Profile & Resume")
public class CandidateProfileController {

    private final ProfileService profileService;
    private final ResumeService resumeService;
    private final CandidateDashboardService dashboardService;
    private final CandidateJobService candidateJobService;

    @GetMapping("/profile")
    @Operation(summary = "Get the signed-in candidate profile")
    public ProfileDtos.CandidateProfileResponse profile() {
        return profileService.getCandidateProfile();
    }

    @PutMapping("/profile")
    @Operation(summary = "Update the signed-in candidate profile")
    public ProfileDtos.CandidateProfileResponse updateProfile(
            @Valid @RequestBody ProfileDtos.CandidateProfileRequest request) {
        return profileService.updateCandidateProfile(request);
    }

    @PostMapping(value = "/profile/photo", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Upload a profile photo")
    public ProfileDtos.CandidateProfileResponse uploadPhoto(@RequestPart("file") MultipartFile file) {
        return profileService.uploadPhoto(file);
    }

    @GetMapping("/profile/photo")
    @Operation(summary = "Fetch the signed-in candidate's photo")
    public ResponseEntity<Resource> photo() {
        ProfileService.CandidatePhoto photo = profileService.loadCandidatePhoto();
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(photo.contentType()))
                .body(photo.resource());
    }

    @GetMapping("/resumes")
    @Operation(summary = "List resumes for the signed-in candidate")
    public List<ResumeDtos.ResumeSummaryResponse> resumes() {
        return resumeService.listResumes();
    }

    @PostMapping(value = "/resumes", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Upload and analyse a PDF or DOCX resume")
    public ResponseEntity<ResumeDtos.ResumeUploadResponse> uploadResume(@RequestPart("file") MultipartFile file) {
        return ResponseEntity.status(201).body(resumeService.upload(file));
    }

    @GetMapping("/resumes/{id}")
    @Operation(summary = "Get full resume analysis")
    public ResumeDtos.ResumeDetailResponse resume(@PathVariable Long id) {
        return resumeService.getResume(id);
    }

    @PostMapping("/resumes/{id}/reanalyze")
    @Operation(summary = "Re-run text and skill extraction")
    public ResumeDtos.ResumeDetailResponse reanalyze(@PathVariable Long id) {
        return resumeService.reanalyze(id);
    }

    @PutMapping("/resumes/{id}/primary")
    @Operation(summary = "Make a resume the primary resume for matching")
    public ResumeDtos.ResumeSummaryResponse setPrimary(@PathVariable Long id) {
        return resumeService.setPrimary(id);
    }

    @DeleteMapping("/resumes/{id}")
    @Operation(summary = "Delete a resume that has not been used in an application")
    public ResponseEntity<Void> deleteResume(@PathVariable Long id) {
        resumeService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/resumes/{id}/download")
    @Operation(summary = "Download the signed-in candidate's resume file")
    public ResponseEntity<Resource> download(@PathVariable Long id) {
        ResumeService.ResumeDownload download = resumeService.downloadForCandidate(id);
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(download.contentType()))
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.attachment()
                                .filename(download.filename(), StandardCharsets.UTF_8)
                                .build().toString())
                .body(download.resource());
    }

    @GetMapping("/jobs")
    @Operation(summary = "Browse open jobs with compatibility scores")
    public PageResponse<JobDtos.JobWithMatchResponse> jobs(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) com.hirelens.entity.EmploymentType employmentType,
            @RequestParam(required = false) com.hirelens.entity.WorkMode workMode,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        return candidateJobService.browseJobs(query, location, employmentType, workMode, page, size);
    }

    @GetMapping("/jobs/{id}")
    @Operation(summary = "Get an open job with the current candidate's match analysis")
    public JobDtos.JobDetailResponse job(@PathVariable Long id) {
        return candidateJobService.getJob(id);
    }

    @GetMapping("/dashboard")
    @Operation(summary = "Candidate dashboard metrics from live data")
    public DashboardDtos.CandidateDashboardResponse dashboard() {
        return dashboardService.dashboard();
    }

    @GetMapping("/skill-gap")
    @Operation(summary = "Skill-gap analysis against open jobs")
    public DashboardDtos.SkillGapResponse skillGap() {
        return candidateJobService.skillGap();
    }
}
