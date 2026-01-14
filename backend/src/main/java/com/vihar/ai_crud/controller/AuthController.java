package com.vihar.ai_crud.controller;

import com.vihar.ai_crud.dto.AuthResponse;
import com.vihar.ai_crud.dto.LoginRequest;
import com.vihar.ai_crud.dto.RegisterRequest;
import com.vihar.ai_crud.service.AuthService;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5174")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public AuthResponse register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }
}
