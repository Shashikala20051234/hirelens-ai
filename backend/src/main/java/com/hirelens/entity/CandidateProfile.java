package com.hirelens.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "candidate_profiles")
public class CandidateProfile extends AuditableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(length = 180)
    private String headline;

    @Column(columnDefinition = "text")
    private String bio;

    @Column(length = 160)
    private String location;

    @Column(length = 40)
    private String phone;

    @Column(name = "experience_years", precision = 4, scale = 1)
    private BigDecimal experienceYears;

    @Column(name = "education_summary", columnDefinition = "text")
    private String educationSummary;

    @Column(name = "profile_picture_path", length = 500)
    private String profilePicturePath;
}
