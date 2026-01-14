package com.vihar.ai_crud.controller;

import com.vihar.ai_crud.dto.ModuleRequest;
import com.vihar.ai_crud.entity.Module;
import com.vihar.ai_crud.service.ModuleService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/modules")
public class ModuleController {

    private final ModuleService moduleService;

    public ModuleController(ModuleService moduleService) {
        this.moduleService = moduleService;
    }

    @PostMapping("/project/{projectId}")
    public Module createModule(@PathVariable Long projectId,
                               @RequestBody ModuleRequest request) {
        return moduleService.createModule(projectId, request);
    }

    @GetMapping("/project/{projectId}")
    public List<Module> getModules(@PathVariable Long projectId) {
        return moduleService.getModulesByProject(projectId);
    }

    @DeleteMapping("/{moduleId}")
    public String deleteModule(@PathVariable Long moduleId) {
        return moduleService.deleteModule(moduleId);
    }
}
