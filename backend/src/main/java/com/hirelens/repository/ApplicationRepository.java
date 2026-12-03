package com.hirelens.repository;

import com.hirelens.entity.Application;
import com.hirelens.entity.ApplicationStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    Optional<Application> findByIdAndCandidateId(Long id, Long candidateId);

    boolean existsByJobIdAndCandidateId(Long jobId, Long candidateId);

    boolean existsByCandidateIdAndJobRecruiterId(Long candidateId, Long recruiterId);

    boolean existsByResumeIdAndJobRecruiterId(Long resumeId, Long recruiterId);

    List<Application> findByJobId(Long jobId);

    boolean existsByResumeId(Long resumeId);

    long countByJobId(Long jobId);

    long countByCandidateId(Long candidateId);

    long countByCandidateIdAndStatus(Long candidateId, ApplicationStatus status);

    long countByJobRecruiterId(Long recruiterId);

    long countByJobRecruiterIdAndStatus(Long recruiterId, ApplicationStatus status);

    long countByStatus(ApplicationStatus status);

    @Query("""
            select a from Application a
            where a.candidate.id = :candidateId
              and (:status is null or a.status = :status)
            """)
    Page<Application> findByCandidate(@Param("candidateId") Long candidateId,
                                      @Param("status") ApplicationStatus status,
                                      Pageable pageable);

    @Query("""
            select a from Application a
            where a.id = :id and a.job.recruiter.id = :recruiterId
            """)
    Optional<Application> findForRecruiter(@Param("id") Long id, @Param("recruiterId") Long recruiterId);

    @Query("""
            select a from Application a
            where a.job.id = :jobId and a.job.recruiter.id = :recruiterId
              and (:status is null or a.status = :status)
              and (:minScore is null or a.matchResult.score >= :minScore)
            """)
    Page<Application> findApplicants(@Param("jobId") Long jobId,
                                     @Param("recruiterId") Long recruiterId,
                                     @Param("status") ApplicationStatus status,
                                     @Param("minScore") java.math.BigDecimal minScore,
                                     Pageable pageable);

    @Query("""
            select a from Application a
            where a.job.id = :jobId and a.job.recruiter.id = :recruiterId
            order by a.matchResult.score desc nulls last, a.appliedAt desc
            """)
    List<Application> findRankedApplicants(@Param("jobId") Long jobId,
                                           @Param("recruiterId") Long recruiterId);

    @Query("""
            select a.status, count(a) from Application a
            where a.job.recruiter.id = :recruiterId
            group by a.status
            """)
    List<Object[]> countByStatusForRecruiter(@Param("recruiterId") Long recruiterId);

    @Query("""
            select a.status, count(a) from Application a
            where a.candidate.id = :candidateId
            group by a.status
            """)
    List<Object[]> countByStatusForCandidate(@Param("candidateId") Long candidateId);

    @Query("""
            select a.status, count(a) from Application a
            group by a.status
            """)
    List<Object[]> countByStatusAll();

    @Query("select avg(m.score) from Application a join a.matchResult m where a.job.recruiter.id = :recruiterId")
    Double averageMatchScoreForRecruiter(@Param("recruiterId") Long recruiterId);

    @Query("select avg(m.score) from Application a join a.matchResult m")
    Double averageMatchScoreAll();

    @Query("""
            select a.job.id, a.job.title, a.job.status, count(a)
            from Application a
            where a.job.recruiter.id = :recruiterId
            group by a.job.id, a.job.title, a.job.status
            order by count(a) desc
            """)
    List<Object[]> applicationsPerJob(@Param("recruiterId") Long recruiterId);

    @Query("""
            select a from Application a
            where a.job.recruiter.id = :recruiterId
            order by a.appliedAt desc
            """)
    List<Application> findRecentForRecruiter(@Param("recruiterId") Long recruiterId, Pageable pageable);

    @Query("""
            select a from Application a
            where a.candidate.id = :candidateId
            order by a.appliedAt desc
            """)
    List<Application> findRecentForCandidate(@Param("candidateId") Long candidateId, Pageable pageable);

    @Query(value = """
            SELECT CAST(a.applied_at AS date) AS day, COUNT(*) AS total
            FROM applications a
            JOIN jobs j ON j.id = a.job_id
            WHERE j.recruiter_id = :recruiterId AND a.applied_at >= :since
            GROUP BY CAST(a.applied_at AS date)
            ORDER BY day
            """, nativeQuery = true)
    List<Object[]> applicationsPerDayForRecruiter(@Param("recruiterId") Long recruiterId,
                                                  @Param("since") Instant since);

    @Query(value = """
            SELECT CAST(a.applied_at AS date) AS day, COUNT(*) AS total
            FROM applications a
            WHERE a.candidate_id = :candidateId AND a.applied_at >= :since
            GROUP BY CAST(a.applied_at AS date)
            ORDER BY day
            """, nativeQuery = true)
    List<Object[]> applicationsPerDayForCandidate(@Param("candidateId") Long candidateId,
                                                  @Param("since") Instant since);

    @Query(value = """
            SELECT CAST(a.applied_at AS date) AS day, COUNT(*) AS total
            FROM applications a
            WHERE a.applied_at >= :since
            GROUP BY CAST(a.applied_at AS date)
            ORDER BY day
            """, nativeQuery = true)
    List<Object[]> applicationsPerDay(@Param("since") Instant since);

    @Query("""
            select a from Application a
            where (:status is null or a.status = :status)
            order by a.appliedAt desc
            """)
    Page<Application> searchForAdmin(@Param("status") ApplicationStatus status, Pageable pageable);
}
