package com.courier.controller;

import com.courier.dto.AuthResponse;
import com.courier.dto.LoginRequest;
import com.courier.dto.RegisterRequest;
import com.courier.dto.PasswordChangeRequest;
import com.courier.dto.PasswordChangeResponse;
import com.courier.service.AuthService;
import com.courier.util.JwtUtil;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {
    
    @Autowired
    private AuthService authService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            // Return 409 Conflict for email already exists, 400 for other validation errors
            if (response.getMessage() != null && response.getMessage().contains("Email already registered")) {
                return ResponseEntity.status(409).body(response);
            } else {
                return ResponseEntity.badRequest().body(response);
            }
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @PostMapping("/officer-login")
    public ResponseEntity<AuthResponse> officerLogin(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.officerLogin(request);
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/change-password")
    public ResponseEntity<PasswordChangeResponse> changePassword(
            @RequestBody PasswordChangeRequest request,
            @RequestHeader("Authorization") String token) {
        
        try {
            System.out.println("=== Password Change Debug ===");
            System.out.println("Password change request received");
            System.out.println("Token: " + token);
            
            // Extract user ID from token
            String jwt = token.substring(7); // Remove "Bearer " prefix
            Long userId = jwtUtil.extractUserId(jwt);
            
            System.out.println("User ID from token: " + userId);
            
            // Validate request
            if (request.getNewPassword() == null || !request.getNewPassword().equals(request.getConfirmPassword())) {
                System.out.println("Password confirmation mismatch");
                return ResponseEntity.badRequest()
                        .body(new PasswordChangeResponse(false, "New password and confirm password do not match"));
            }
            
            // Change password
            PasswordChangeResponse response = authService.changePassword(userId, request);
            
            System.out.println("Password change response: " + response.isSuccess() + " - " + response.getMessage());
            
            if (response.isSuccess()) {
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.badRequest().body(response);
            }
            
        } catch (Exception e) {
            System.err.println("Error in password change endpoint: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(500)
                    .body(new PasswordChangeResponse(false, "Internal server error: " + e.getMessage()));
        }
    }
}
 