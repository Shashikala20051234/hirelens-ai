package com.hirelens.config;

import com.hirelens.service.FileStorageService;
import com.hirelens.service.MatchService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.io.InputStream;

/**
 * Development conveniences that keep seeded demo data truthful:
 * 1. materialise the sample resume files so download links work;
 * 2. compute every seeded match result with the real matching engine.
 */
@Slf4j
@Component
@Profile("dev")
@RequiredArgsConstructor
public class DevSeedInitializer implements ApplicationRunner {

    private final FileStorageService fileStorageService;
    private final MatchService matchService;

    @Override
    public void run(ApplicationArguments args) {
        copySeedFile("seed/ananya-rao-resume.txt");
        copySeedFile("seed/rohan-iyer-resume.txt");

        int recomputed = 0;
        try {
            recomputed = matchService.recomputeAllApplications();
        } catch (RuntimeException ex) {
            log.warn("Could not recompute seeded match results: {}", ex.getMessage());
        }
        if (recomputed > 0) {
            log.info("Recomputed {} match result(s) with the rule-based matching engine.", recomputed);
        }
        log.info("HireLens AI ready. Demo accounts use the password HireLens@2026.");
    }

    private void copySeedFile(String storedPath) {
        try {
            if (fileStorageService.exists(storedPath)) {
                return;
            }
            ClassPathResource resource = new ClassPathResource(storedPath);
            try (InputStream inputStream = resource.getInputStream()) {
                fileStorageService.prepareSeedFile(storedPath, inputStream.readAllBytes());
            }
        } catch (IOException | RuntimeException ex) {
            log.warn("Could not materialise seed resume {}: {}", storedPath, ex.getMessage());
        }
    }
}
