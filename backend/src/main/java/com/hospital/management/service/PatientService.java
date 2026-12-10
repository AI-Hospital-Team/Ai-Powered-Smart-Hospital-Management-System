
package com.hospital.management.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hospital.management.entity.Patient;
import com.hospital.management.entity.User;
import com.hospital.management.repository.PatientRepository;
import com.hospital.management.repository.UserRepository;

@Service
public class PatientService {

    private final PatientRepository patientRepository;
    private final UserRepository userRepository;

    public PatientService(
            PatientRepository patientRepository,
            UserRepository userRepository) {

        this.patientRepository = patientRepository;
        this.userRepository = userRepository;
    }

    public List<Patient> getAllPatients() {
    List<Patient> patients = patientRepository.findAll();

    patients.forEach(patient -> {
        String status = userRepository
                .findByPatientId(patient.getPatientId())
                .map(User::getStatus)
                .orElse("NO_ACCOUNT");

        patient.setAccountStatus(status);
    });

    return patients;
}

    public Patient getPatientById(Integer patientId) {
        return patientRepository.findById(patientId)
                .orElseThrow(() ->
                    new RuntimeException("Patient not found"));
    }

    public Patient getPatientByEmail(String email) {
        return patientRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("Patient not found"));
    }

    public Patient createPatient(Patient patient) {
        return patientRepository.save(patient);
    }

    public Patient updatePatient(
            Integer patientId,
            Patient updatedPatient) {

        Patient patient = getPatientById(patientId);

        patient.setName(updatedPatient.getName());
        patient.setAge(updatedPatient.getAge());
        patient.setGender(updatedPatient.getGender());
        patient.setPhone(updatedPatient.getPhone());
        patient.setEmail(updatedPatient.getEmail());
        patient.setAddress(updatedPatient.getAddress());
        patient.setBloodGroup(updatedPatient.getBloodGroup());
        patient.setDateOfBirth(updatedPatient.getDateOfBirth());

        return patientRepository.save(patient);
    }

    // Deactivate patient without deleting medical data
    @Transactional
    public void deletePatient(Integer patientId) {

        // Verify patient exists
        getPatientById(patientId);

        // Find linked login account
        userRepository.findByPatientId(patientId)
                .ifPresent(user -> {
                    user.setStatus("INACTIVE");
                    userRepository.save(user);
                });

        // IMPORTANT:
        // Do not delete the patient record.
        // Preserve patient information and medical history.
    }
}
