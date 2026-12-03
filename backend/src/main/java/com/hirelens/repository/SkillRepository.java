package com.hirelens.repository;

import com.hirelens.entity.Skill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface SkillRepository extends JpaRepository<Skill, Long> {

    Optional<Skill> findByNameIgnoreCase(String name);

    List<Skill> findAllByOrderByNameAsc();

    List<Skill> findByNameIn(Collection<String> names);

    @Query("""
            select s.name, count(distinct j.id)
            from Job j join j.requiredSkills s
            where j.status = com.hirelens.entity.JobStatus.OPEN
            group by s.name
            order by count(distinct j.id) desc, s.name asc
            """)
    List<Object[]> findTopSkillsInOpenJobs();

    @Query("""
            select s.name, count(distinct j.id)
            from Job j join j.requiredSkills s
            where j.recruiter.id = :recruiterId
            group by s.name
            order by count(distinct j.id) desc, s.name asc
            """)
    List<Object[]> findTopSkillsForRecruiter(@Param("recruiterId") Long recruiterId);
}
