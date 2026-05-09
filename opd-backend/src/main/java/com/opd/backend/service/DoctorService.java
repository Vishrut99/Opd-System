package com.opd.backend.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.opd.backend.dto.DoctorRequest;
import com.opd.backend.dto.DoctorResponse;
import com.opd.backend.entity.Doctor;
import com.opd.backend.exception.ResourceNotFoundException;
import com.opd.backend.repository.DoctorRepository;

@Service
@Transactional
public class DoctorService {

    private final DoctorRepository doctorRepository;

    public DoctorService(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    public DoctorResponse createDoctor(DoctorRequest request) {
        Doctor doctor = new Doctor();
        doctor.setName(request.getName());
        doctor.setSpecialization(request.getSpecialization());
        doctor.setPhoneNumber(request.getPhoneNumber());
        return toResponse(doctorRepository.save(doctor));
    }

    @Transactional(readOnly = true)
    public List<DoctorResponse> getAllDoctors() {
        return doctorRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public DoctorResponse getDoctorById(Integer doctorId) {
        return toResponse(getDoctorEntity(doctorId));
    }

    public DoctorResponse updateDoctor(Integer doctorId, DoctorRequest request) {
        Doctor doctor = getDoctorEntity(doctorId);
        doctor.setName(request.getName());
        doctor.setSpecialization(request.getSpecialization());
        doctor.setPhoneNumber(request.getPhoneNumber());
        return toResponse(doctorRepository.save(doctor));
    }

    public void deleteDoctor(Integer doctorId) {
        Doctor doctor = getDoctorEntity(doctorId);
        doctorRepository.delete(doctor);
    }

    private Doctor getDoctorEntity(Integer doctorId) {
        return doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found"));
    }

    private DoctorResponse toResponse(Doctor doctor) {
        return new DoctorResponse(doctor.getDoctorId(), doctor.getName(), doctor.getSpecialization(), doctor.getPhoneNumber());
    }
}
