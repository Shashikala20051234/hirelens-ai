package com.hirelens.service;

import com.hirelens.exception.BadRequestException;
import com.hirelens.exception.ResourceNotFoundException;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardOpenOption;
import java.time.Instant;
import java.util.Locale;
import java.util.UUID;

@Service
public class FileStorageService {

    public record StoredFile(String originalFilename, String storedFilename, String contentType, long sizeBytes) {
    }

    private final Path root;
    private final long maxResumeBytes;
    private final long maxImageBytes;

    public FileStorageService(@Value("${app.upload.dir}") String uploadDir,
                              @Value("${app.upload.max-resume-bytes}") long maxResumeBytes,
                              @Value("${app.upload.max-image-bytes}") long maxImageBytes) {
        this.root = Paths.get(uploadDir).toAbsolutePath().normalize();
        this.maxResumeBytes = maxResumeBytes;
        this.maxImageBytes = maxImageBytes;
    }

    @PostConstruct
    void init() {
        try {
            Files.createDirectories(root);
        } catch (IOException ex) {
            throw new IllegalStateException("Could not create upload directory: " + root, ex);
        }
    }

    public StoredFile storeResume(MultipartFile file, Long candidateId) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Choose a resume file to upload.");
        }
        if (file.getSize() > maxResumeBytes) {
            throw new BadRequestException("Resume files must be " + (maxResumeBytes / (1024 * 1024)) + " MB or smaller.");
        }
        String original = sanitizeFilename(file.getOriginalFilename());
        String extension = extensionOf(original);
        if (!extension.equals("pdf") && !extension.equals("docx")) {
            throw new BadRequestException("Only PDF and DOCX resumes are supported.");
        }
        byte[] bytes = readBytes(file);
        verifyMagic(bytes, extension, false);

        String stored = "candidate-" + candidateId + "/resumes/" + UUID.randomUUID() + "." + extension;
        Path target = safeResolve(stored);
        write(target, bytes);
        return new StoredFile(original, stored, contentTypeFor(extension), bytes.length);
    }

    public StoredFile storeAvatar(MultipartFile file, Long candidateId) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Choose an image to upload.");
        }
        if (file.getSize() > maxImageBytes) {
            throw new BadRequestException("Profile images must be " + (maxImageBytes / (1024 * 1024)) + " MB or smaller.");
        }
        String original = sanitizeFilename(file.getOriginalFilename());
        String extension = extensionOf(original);
        if (!extension.equals("png") && !extension.equals("jpg") && !extension.equals("jpeg")
                && !extension.equals("webp")) {
            throw new BadRequestException("Profile images must be PNG, JPG or WEBP.");
        }
        byte[] bytes = readBytes(file);
        verifyMagic(bytes, extension, true);

        String stored = "candidate-" + candidateId + "/avatar/" + UUID.randomUUID() + "." + extension;
        Path target = safeResolve(stored);
        write(target, bytes);
        return new StoredFile(original, stored, contentTypeFor(extension), bytes.length);
    }

    public Resource load(String storedFilename) {
        Path path = safeResolve(storedFilename);
        try {
            Resource resource = new UrlResource(path.toUri());
            if (!resource.exists() || !resource.isReadable()) {
                throw new ResourceNotFoundException("The stored file is no longer available.");
            }
            return resource;
        } catch (IOException ex) {
            throw new ResourceNotFoundException("The stored file is no longer available.");
        }
    }

    public boolean exists(String storedFilename) {
        try {
            return storedFilename != null && Files.isRegularFile(safeResolve(storedFilename));
        } catch (RuntimeException ex) {
            return false;
        }
    }

    public Path prepareSeedFile(String storedFilename, byte[] content) {
        Path target = safeResolve(storedFilename);
        if (!Files.exists(target)) {
            write(target, content);
        }
        return target;
    }

    public void deleteQuietly(String storedFilename) {
        if (storedFilename == null || storedFilename.isBlank()) {
            return;
        }
        try {
            Files.deleteIfExists(safeResolve(storedFilename));
        } catch (IOException | RuntimeException ignored) {
            // A missing file should never break a database operation.
        }
    }

    public String contentTypeFor(String extension) {
        return switch (extension.toLowerCase(Locale.ROOT)) {
            case "pdf" -> "application/pdf";
            case "docx" -> "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
            case "png" -> "image/png";
            case "jpg", "jpeg" -> "image/jpeg";
            case "webp" -> "image/webp";
            default -> "application/octet-stream";
        };
    }

    public String extensionOf(String filename) {
        int dot = filename.lastIndexOf('.');
        return dot < 0 ? "" : filename.substring(dot + 1).toLowerCase(Locale.ROOT);
    }

    private byte[] readBytes(MultipartFile file) {
        try {
            return file.getBytes();
        } catch (IOException ex) {
            throw new BadRequestException("The uploaded file could not be read.");
        }
    }

    private void verifyMagic(byte[] bytes, String extension, boolean image) {
        boolean valid;
        if (extension.equals("pdf")) {
            valid = bytes.length >= 4 && bytes[0] == '%' && bytes[1] == 'P' && bytes[2] == 'D' && bytes[3] == 'F';
        } else if (extension.equals("docx")) {
            valid = bytes.length >= 4 && bytes[0] == 0x50 && bytes[1] == 0x4B;
        } else if (extension.equals("png")) {
            valid = bytes.length >= 8 && (bytes[0] & 0xFF) == 0x89 && bytes[1] == 0x50 && bytes[2] == 0x4E && bytes[3] == 0x47;
        } else if (extension.equals("jpg") || extension.equals("jpeg")) {
            valid = bytes.length >= 3 && (bytes[0] & 0xFF) == 0xFF && (bytes[1] & 0xFF) == 0xD8 && (bytes[2] & 0xFF) == 0xFF;
        } else if (extension.equals("webp")) {
            valid = bytes.length >= 12 && bytes[0] == 'R' && bytes[1] == 'I' && bytes[2] == 'F' && bytes[3] == 'F'
                    && bytes[8] == 'W' && bytes[9] == 'E' && bytes[10] == 'B' && bytes[11] == 'P';
        } else {
            valid = false;
        }
        if (!valid) {
            throw new BadRequestException("The file content does not match its " + (image ? "image" : "document") + " type.");
        }
    }

    private void write(Path target, byte[] bytes) {
        try {
            Files.createDirectories(target.getParent());
            Files.write(target, bytes, StandardOpenOption.CREATE_NEW, StandardOpenOption.WRITE);
        } catch (IOException ex) {
            throw new IllegalStateException("The file could not be stored securely.", ex);
        }
    }

    private Path safeResolve(String storedFilename) {
        if (storedFilename == null || storedFilename.isBlank()) {
            throw new BadRequestException("Invalid file reference.");
        }
        Path resolved = root.resolve(storedFilename.replace('\\', '/')).normalize();
        if (!resolved.startsWith(root) || resolved.equals(root)) {
            throw new BadRequestException("Invalid file path.");
        }
        return resolved;
    }

    private String sanitizeFilename(String filename) {
        if (filename == null || filename.isBlank()) {
            return "resume-" + Instant.now().toEpochMilli();
        }
        String cleaned = filename.replace('\\', '/');
        int slash = cleaned.lastIndexOf('/');
        if (slash >= 0) {
            cleaned = cleaned.substring(slash + 1);
        }
        cleaned = cleaned.replaceAll("[\\p{Cntrl}]", "").trim();
        if (cleaned.length() > 180) {
            cleaned = cleaned.substring(cleaned.length() - 180);
        }
        return cleaned.isBlank() ? "resume-" + Instant.now().toEpochMilli() : cleaned;
    }
}
