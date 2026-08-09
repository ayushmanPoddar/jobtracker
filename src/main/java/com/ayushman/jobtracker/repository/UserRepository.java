package com.ayushman.jobtracker.repository;

import com.ayushman.jobtracker.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User,Long> {
    boolean existsByEmail(String email);

    java.util.Optional<User> findByEmail(String email);
}
