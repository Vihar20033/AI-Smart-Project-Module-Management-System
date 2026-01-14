package com.vihar.ai_crud.service;

import com.vihar.ai_crud.dto.ProjectRequest;
import com.vihar.ai_crud.entity.Project;
import com.vihar.ai_crud.entity.User;
import com.vihar.ai_crud.repository.ProjectRepository;
import com.vihar.ai_crud.repository.UserRepository;
import com.vihar.ai_crud.security.AuthUtil;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    public ProjectService(ProjectRepository projectRepository, UserRepository userRepository) {
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
    }

    public Project createProject(ProjectRequest request) {

        String email = AuthUtil.getLoggedInEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Project project = new Project();
        project.setName(request.getName());
        project.setUser(user); // ✅ important

        return projectRepository.save(project);
    }

    public List<Project> getAllProjects() {
        String email = AuthUtil.getLoggedInEmail();
        return projectRepository.findByUserEmail(email);
    }

    public String deleteProject(Long projectId) {

        String email = AuthUtil.getLoggedInEmail();

        Project project = projectRepository.findByIdAndUserEmail(projectId, email)
                .orElseThrow(() -> new RuntimeException("Project not found or not allowed"));

        projectRepository.delete(project);
        return "Project deleted ✅";
    }
}
