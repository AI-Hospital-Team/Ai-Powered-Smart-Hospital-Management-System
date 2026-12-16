
package com.hospital.management.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.hospital.management.entity.Doctor;
import com.hospital.management.service.DoctorService;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    // =====================================================
    // GET ALL DOCTORS
    // =====================================================

    @GetMapping
    public ResponseEntity<List<Doctor>> getAllDoctors() {

        return ResponseEntity.ok(
                doctorService.getAllDoctors()
        );
    }

    // =====================================================
    // GET DOCTOR BY ID
    // =====================================================

    @GetMapping("/{doctorId}")
    public ResponseEntity<Doctor> getDoctorById(
            @PathVariable Integer doctorId) {

        return ResponseEntity.ok(
                doctorService.getDoctorById(doctorId)
        );
    }

    // =====================================================
    // GET DOCTORS BY SHIFT
    // =====================================================

    @GetMapping("/shift/{shift}")
    public ResponseEntity<List<Doctor>> getDoctorsByShift(
            @PathVariable String shift) {

        return ResponseEntity.ok(
                doctorService.getDoctorsByShift(shift)
        );
    }

    // =====================================================
    // CREATE DOCTOR ACCOUNT
    // ADMIN CREATES DOCTOR DIRECTLY
    // =====================================================

    @PostMapping("/account")
    public ResponseEntity<Doctor> createDoctorAccount(
            @RequestBody DoctorAccountRequest request) {

        Doctor doctor = new Doctor();

        doctor.setName(request.name());
        doctor.setEmail(request.email());
        doctor.setSpecialization(request.specialization());

        Doctor savedDoctor =
                doctorService.createDoctorAccount(
                        doctor,
                        request.email(),
                        request.password()
                );

        return ResponseEntity.ok(savedDoctor);
    }

    // =====================================================
    // ADMIN APPROVES DOCTOR
    // Doctor status -> APPROVED
    // User status   -> ACTIVE
    // =====================================================

    @PutMapping("/{doctorId}/approve")
    public ResponseEntity<Doctor> approveDoctor(
            @PathVariable Integer doctorId) {

        Doctor doctor =
                doctorService.approveDoctor(doctorId);

        return ResponseEntity.ok(doctor);
    }

    // =====================================================
    // ADMIN REJECTS DOCTOR
    // Doctor status -> REJECTED
    // User status   -> REJECTED
    // =====================================================

    @PutMapping("/{doctorId}/reject")
    public ResponseEntity<Doctor> rejectDoctor(
            @PathVariable Integer doctorId) {

        Doctor doctor =
                doctorService.rejectDoctor(doctorId);

        return ResponseEntity.ok(doctor);
    }

    // =====================================================
    // CREATE DOCTOR
    // =====================================================

    @PostMapping
    public ResponseEntity<Doctor> createDoctor(
            @RequestBody Doctor doctor) {

        return ResponseEntity.ok(
                doctorService.createDoctor(doctor)
        );
    }

    // =====================================================
    // UPDATE DOCTOR
    // =====================================================

    @PutMapping("/{doctorId}")
    public ResponseEntity<Doctor> updateDoctor(
            @PathVariable Integer doctorId,
            @RequestBody Doctor doctor) {

        return ResponseEntity.ok(
                doctorService.updateDoctor(
                        doctorId,
                        doctor
                )
        );
    }

    // =====================================================
    // DELETE DOCTOR
    // =====================================================

    @DeleteMapping("/{doctorId}")
    public ResponseEntity<String> deleteDoctor(
            @PathVariable Integer doctorId) {

        doctorService.deleteDoctor(doctorId);

        return ResponseEntity.ok(
                "Doctor deleted successfully"
        );
    }

    // =====================================================
    // ADMIN DOCTOR ACCOUNT REQUEST
    // =====================================================

    public record DoctorAccountRequest(
            String name,
            String email,
            String password,
            String specialization
    ) {}
}
