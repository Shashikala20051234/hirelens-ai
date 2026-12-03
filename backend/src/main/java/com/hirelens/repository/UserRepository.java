package com.hirelens.repository;

import com.hirelens.entity.Role;
import com.hirelens.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);

    long countByRole(Role role);

    long countByRoleAndActiveTrue(Role role);

    long countByActiveTrue();

    long countByActiveFalse();

    List<User> findTop8ByOrderByCreatedAtDesc();

    List<User> findByCreatedAtAfterOrderByCreatedAtAsc(Instant since);

    @Query("""
            select u from User u
            where (:role is null or u.role = :role)
              and (:active is null or u.active = :active)
              and (:q is null or lower(u.fullName) like :q or lower(u.email) like :q)
            """)
    Page<User> search(@Param("role") Role role,
                      @Param("active") Boolean active,
                      @Param("q") String q,
                      Pageable pageable);
}
