package com.hirelens.controller;

import com.hirelens.dto.SkillDtos;
import com.hirelens.util.SkillCatalog;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
@RequiredArgsConstructor
@Tag(name = "Skills")
public class SkillController {

    private final SkillCatalog skillCatalog;

    @GetMapping
    @Operation(summary = "List the curated skill catalog used for extraction and matching")
    public List<SkillDtos.SkillResponse> catalog() {
        return skillCatalog.all().stream()
                .map(skill -> new SkillDtos.SkillResponse(
                        null, skill.name(), skill.category(), skill.learningResource()))
                .toList();
    }
}
