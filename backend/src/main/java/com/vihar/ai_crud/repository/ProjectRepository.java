package com.vihar.ai_crud.repository;

import com.vihar.ai_crud.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {

    List<Project> findByUserEmail(String email);

    Optional<Project> findByIdAndUserEmail(Long id, String email);
}
