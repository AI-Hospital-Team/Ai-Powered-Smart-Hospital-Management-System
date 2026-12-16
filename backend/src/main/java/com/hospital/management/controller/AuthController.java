
package com.hospital.management.controller;

import java.time.LocalDateTime;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.hospital.management.dto.LoginResponse;
import com.hospital.management.entity.PasswordResetRequest;
import com.hospital.management.entity.User;
import com.hospital.management.exception.GlobalExceptionHandler;
import com.hospital.management.service.AuthService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // =====================================================
    // LOGIN
    // =====================================================

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody LoginRequest request,
            HttpServletRequest httpRequest) {

        try {

            LoginResponse user = authService.login(
                    request.email(),
                    request.password(),
                    request.role()
            );

            return ResponseEntity.ok(user);

        } catch (RuntimeException exception) {

            GlobalExceptionHandler.ApiError error =
                    new GlobalExceptionHandler.ApiError(
                            LocalDateTime.now(),
                            HttpStatus.UNAUTHORIZED.value(),
                            HttpStatus.UNAUTHORIZED.getReasonPhrase(),
                            exception.getMessage() != null
                                    ? exception.getMessage()
                                    : "Invalid email or password",
                            httpRequest.getRequestURI()
                    );

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(error);
        }
    }

    // =====================================================
    // PATIENT REGISTRATION
    // =====================================================

    @PostMapping("/register")
    public ResponseEntity<User> register(
            @RequestBody RegisterRequest request) {

        User user = authService.registerPatient(
                request.fullName(),
                request.email(),
                request.password(),
                request.mobile(),
                request.dob(),
                request.gender(),
                request.bloodGroup(),
                request.address()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(user);
    }

    // =====================================================
    // DOCTOR REGISTRATION
    // =====================================================

    @PostMapping("/register-doctor")
    public ResponseEntity<User> registerDoctor(
            @RequestBody DoctorRegisterRequest request) {

        User user = authService.registerDoctor(
                request.fullName(),
                request.email(),
                request.password(),
                request.mobile(),
                request.dob(),
                request.gender(),
                request.specialization(),
                request.qualification(),
                request.medicalRegistrationNo(),
                request.hospitalAssociation(),
                request.address()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(user);
    }

    // =====================================================
    // PASSWORD RESET REQUEST
    // =====================================================

    @PostMapping("/password-reset/request")
    public ResponseEntity<PasswordResetRequest>
    createPasswordResetRequest(
            @RequestBody PasswordResetRequestDto request) {

        PasswordResetRequest result =
                authService.createPasswordResetRequest(
                        request.email()
                );

        return ResponseEntity.ok(result);
    }

    // =====================================================
    // PASSWORD RESET AFTER ADMIN APPROVAL
    // =====================================================

    @PostMapping("/password-reset/reset")
    public ResponseEntity<String> resetPasswordByRequest(
            @RequestBody ResetPasswordByRequestDto request) {

        authService.resetPasswordByRequest(
                request.email(),
                request.requestCode(),
                request.newPassword()
        );

        return ResponseEntity.ok(
                "Password reset successfully"
        );
    }

    // =====================================================
    // LOGIN REQUEST DTO
    // =====================================================

    public record LoginRequest(
            String email,
            String password,
            String role
    ) {}

    // =====================================================
    // PATIENT REGISTRATION DTO
    // =====================================================

    public record RegisterRequest(
            String fullName,
            String email,
            String password,
            String mobile,
            String dob,
            String gender,
            String bloodGroup,
            String address
    ) {}

    // =====================================================
    // DOCTOR REGISTRATION DTO
    // =====================================================

    public record DoctorRegisterRequest(
            String fullName,
            String email,
            String password,
            String mobile,
            String dob,
            String gender,
            String specialization,
            String qualification,
            String medicalRegistrationNo,
            String hospitalAssociation,
            String address
    ) {}

    // =====================================================
    // PASSWORD RESET REQUEST DTO
    // =====================================================

    public record PasswordResetRequestDto(
            String email
    ) {}

    // =====================================================
    // PASSWORD RESET DTO
    // =====================================================

    public record ResetPasswordByRequestDto(
            String email,
            String requestCode,
            String newPassword
    ) {}
}
