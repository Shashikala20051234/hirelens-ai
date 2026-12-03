package com.hirelens.service.intelligence;

public interface ResumeTextExtractor {

    boolean supports(String filename, String contentType);

    String extract(byte[] content);
}
