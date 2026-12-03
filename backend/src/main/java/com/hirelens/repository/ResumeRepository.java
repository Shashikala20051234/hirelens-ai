package com.hirelens.repository;

import com.hirelens.entity.Resume;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ResumeRepository extends JpaRepository<Resume, Long> {

    List<Resume> findByCandidateIdOrderByCreatedAtDesc(Long candidateId);

    Optional<Resume> findByIdAndCandidateId(Long id, Long candidateId);

    Optional<Resume> findFirstByCandidateIdAndPrimaryResumeTrueOrderByCreatedAtDesc(Long candidateId);

    List<Resume> findByCandidateIdAndPrimaryResumeTrue(Long candidateId);

    long countByCandidateId(Long candidateId);
}
