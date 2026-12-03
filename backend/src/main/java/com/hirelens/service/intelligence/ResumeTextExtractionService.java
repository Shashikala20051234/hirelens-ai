package com.hirelens.service.intelligence;

import com.hirelens.exception.BadRequestException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ResumeTextExtractionService {

    private final List<ResumeTextExtractor> extractors;

    public String extract(String filename, String contentType, byte[] content) {
        ResumeTextExtractor extractor = extractors.stream()
                .filter(candidate -> candidate.supports(filename, contentType))
                .findFirst()
                .orElseThrow(() -> new BadRequestException("Only PDF and DOCX resumes are supported."));
        String text;
        try {
            text = extractor.extract(content);
        } catch (IllegalStateException ex) {
            throw new BadRequestException(ex.getMessage());
        }
        if (text == null || text.trim().length() < 20) {
            throw new BadRequestException("No readable text was found in this document. "
                    + "If it is a scanned image, upload a text-based PDF or DOCX.");
        }
        return text.trim();
    }
}
