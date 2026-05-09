package com.opd.backend.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.opd.backend.dto.PatientCreateRequest;
import com.opd.backend.dto.PatientResponse;
import com.opd.backend.entity.Patient;
import com.opd.backend.exception.BadRequestException;
import com.opd.backend.exception.ResourceNotFoundException;
import com.opd.backend.repository.PatientRepository;

@Service
@Transactional
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    public PatientResponse createPatient(PatientCreateRequest request) {
        Patient patient = new Patient();
        patient.setName(request.getName());
        patient.setGender(request.getGender());
        patient.setAge(request.getAge());
        patient.setPhoneNumber(request.getPhoneNumber());
        return toResponse(patientRepository.save(patient));
    }

    @Transactional(readOnly = true)
    public List<PatientResponse> getAllPatients() {
        return patientRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public PatientResponse getPatientById(Integer patientId) {
        return toResponse(getPatientEntity(patientId));
    }

    public PatientResponse updatePatient(Integer patientId, PatientCreateRequest request) {
        Patient patient = getPatientEntity(patientId);
        patient.setName(request.getName());
        patient.setGender(request.getGender());
        patient.setAge(request.getAge());
        patient.setPhoneNumber(request.getPhoneNumber());
        return toResponse(patientRepository.save(patient));
    }

    public void deletePatient(Integer patientId) {
        Patient patient = getPatientEntity(patientId);
        patientRepository.delete(patient);
    }

    @Transactional(readOnly = true)
    public List<PatientResponse> searchPatients(String query) {
        if (query == null || query.isBlank()) {
            throw new BadRequestException("Search query is required");
        }
        return patientRepository.findByNameContainingIgnoreCaseOrPhoneNumberContaining(query, query).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    private Patient getPatientEntity(Integer patientId) {
        return patientRepository.findById(patientId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found"));
    }

    private PatientResponse toResponse(Patient patient) {
        return new PatientResponse(patient.getPatientId(), patient.getName(), patient.getGender(), patient.getAge(),
                patient.getPhoneNumber());
    }
}
