package com.vihar.ai_crud.service;

import com.vihar.ai_crud.dto.ModuleRequest;
import com.vihar.ai_crud.entity.Module;
import com.vihar.ai_crud.entity.Project;
import com.vihar.ai_crud.repository.ModuleRepository;
import com.vihar.ai_crud.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ModuleService {

    private final ModuleRepository moduleRepository;
    private final ProjectRepository projectRepository;

    public ModuleService(ModuleRepository moduleRepository, ProjectRepository projectRepository) {
        this.moduleRepository = moduleRepository;
        this.projectRepository = projectRepository;
    }

    public Module createModule(Long projectId, ModuleRequest request) {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found ❌"));

        Module module = Module.builder()
                .moduleName(request.getModuleName())
                .schemaJson(request.getSchemaJson())
                .project(project)
                .build();

        return moduleRepository.save(module);
    }

    public List<Module> getModulesByProject(Long projectId) {
        return moduleRepository.findByProjectId(projectId);
    }

    public String deleteModule(Long moduleId) {
        moduleRepository.deleteById(moduleId);
        return "Module deleted ✅";
    }
}
