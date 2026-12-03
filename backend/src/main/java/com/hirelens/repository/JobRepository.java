package com.hirelens.repository;

import com.hirelens.entity.EmploymentType;
import com.hirelens.entity.Job;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.WorkMode;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface JobRepository extends JpaRepository<Job, Long> {

    Optional<Job> findByIdAndRecruiterId(Long id, Long recruiterId);

    List<Job> findByStatusOrderByPostedAtDesc(JobStatus status);

    @Query("""
            select j from Job j
            where j.status = com.hirelens.entity.JobStatus.OPEN
              and (j.closingDate is null or j.closingDate >= current_date)
            order by j.postedAt desc nulls last, j.createdAt desc
            """)
    List<Job> findOpenJobs();

    List<Job> findByRecruiterIdAndStatus(Long recruiterId, JobStatus status);

    long countByStatus(JobStatus status);

    @Query("""
            select count(j) from Job j
            where j.status = com.hirelens.entity.JobStatus.OPEN
              and (j.closingDate is null or j.closingDate >= current_date)
            """)
    long countOpenActive();

    long countByRecruiterId(Long recruiterId);

    long countByRecruiterIdAndStatus(Long recruiterId, JobStatus status);

    long countByCompanyId(Long companyId);

    List<Job> findTop5ByOrderByCreatedAtDesc();

    Job saveAndFlush(Job job);

    @Query("""
            select j from Job j
            where j.status = :status
              and (j.closingDate is null or j.closingDate >= current_date)
              and (:q is null or lower(j.title) like :q or lower(j.description) like :q or lower(j.company.name) like :q)
              and (:location is null or lower(j.location) like :location)
              and (:employmentType is null or j.employmentType = :employmentType)
              and (:workMode is null or j.workMode = :workMode)
            """)
    Page<Job> searchPublic(@Param("status") JobStatus status,
                           @Param("q") String q,
                           @Param("location") String location,
                           @Param("employmentType") EmploymentType employmentType,
                           @Param("workMode") WorkMode workMode,
                           Pageable pageable);

    @Query("""
            select j from Job j
            where j.recruiter.id = :recruiterId
              and (:status is null or j.status = :status)
              and (:q is null or lower(j.title) like :q)
            """)
    Page<Job> searchForRecruiter(@Param("recruiterId") Long recruiterId,
                                 @Param("status") JobStatus status,
                                 @Param("q") String q,
                                 Pageable pageable);

    @Query("""
            select j from Job j
            where (:status is null or j.status = :status)
              and (:q is null or lower(j.title) like :q or lower(j.company.name) like :q)
            """)
    Page<Job> searchForAdmin(@Param("status") JobStatus status,
                             @Param("q") String q,
                             Pageable pageable);
}
