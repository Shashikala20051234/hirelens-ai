package com.hirelens.controller;

import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.entity.EmploymentType;
import com.hirelens.entity.WorkMode;
import com.hirelens.service.PublicJobService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
@Tag(name = "Public")
public class PublicController {

    private final PublicJobService publicJobService;

    @GetMapping("/stats")
    @Operation(summary = "Public platform counts for the landing page")
    public DashboardDtos.PublicStatsResponse stats() {
        return publicJobService.stats();
    }

    @GetMapping("/jobs")
    @Operation(summary = "Browse open jobs without authentication")
    public PageResponse<JobDtos.JobSummaryResponse> jobs(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) EmploymentType employmentType,
            @RequestParam(required = false) WorkMode workMode,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        return publicJobService.browseJobs(query, location, employmentType, workMode, page, size);
    }

    @GetMapping("/jobs/{id}")
    @Operation(summary = "Read an open job")
    public JobDtos.JobDetailResponse job(@PathVariable Long id) {
        return publicJobService.getJob(id);
    }
}
