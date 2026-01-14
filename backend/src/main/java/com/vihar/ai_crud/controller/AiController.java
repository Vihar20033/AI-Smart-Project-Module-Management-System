package com.vihar.ai_crud.controller;

import com.vihar.ai_crud.service.GeminiAiService;
import com.vihar.ai_crud.dto.PromptRequest;
import com.vihar.ai_crud.dto.ModuleRequest;
import com.vihar.ai_crud.entity.Module;
import com.vihar.ai_crud.service.ModuleService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    private final GeminiAiService geminiAiService;
    private final ModuleService moduleService;

    public AiController(GeminiAiService geminiAiService, ModuleService moduleService) {
        this.geminiAiService = geminiAiService;
        this.moduleService = moduleService;
    }

    @PostMapping("/generate-module/{projectId}")
    public Module generateModule(@PathVariable Long projectId,
                                 @RequestBody PromptRequest request) {

        // ✅ get schemaJson from Gemini
        String schemaJson = geminiAiService.generateSchemaFromPrompt(request.getPrompt());

        // ✅ create module in DB
        ModuleRequest moduleRequest = new ModuleRequest();
        moduleRequest.setModuleName("AI-Generated");
        moduleRequest.setSchemaJson(schemaJson);

        return moduleService.createModule(projectId, moduleRequest);
    }
}
