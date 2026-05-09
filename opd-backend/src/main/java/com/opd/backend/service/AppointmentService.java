package com.opd.backend.service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.opd.backend.dto.AppointmentCreateRequest;
import com.opd.backend.dto.AppointmentUpdateRequest;
import com.opd.backend.dto.AppointmentResponse;
import com.opd.backend.entity.Appointment;
import com.opd.backend.entity.Doctor;
import com.opd.backend.entity.Patient;
import com.opd.backend.exception.BadRequestException;
import com.opd.backend.exception.ResourceNotFoundException;
import com.opd.backend.repository.AppointmentRepository;
import com.opd.backend.repository.DoctorRepository;
import com.opd.backend.repository.PatientRepository;

@Service
@Transactional
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public AppointmentService(AppointmentRepository appointmentRepository, PatientRepository patientRepository,
                              DoctorRepository doctorRepository) {
        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

    public AppointmentResponse createAppointment(AppointmentCreateRequest request) {
        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found"));
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found"));

        boolean exists = appointmentRepository
                .existsByPatientPatientIdAndDoctorDoctorIdAndAppointmentDateAndAppointmentTime(patient.getPatientId(),
                        doctor.getDoctorId(), request.getAppointmentDate(), request.getAppointmentTime());
        if (exists) {
            throw new BadRequestException("Appointment slot already exists");
        }

        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDate(request.getAppointmentDate());
        appointment.setAppointmentTime(request.getAppointmentTime());

        return toResponse(appointmentRepository.save(appointment));
    }

    @Transactional(readOnly = true)
    public List<AppointmentResponse> getAllAppointments() {
        return appointmentRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public AppointmentResponse getAppointmentById(Integer appointmentId) {
        return toResponse(getAppointmentEntity(appointmentId));
    }

    public AppointmentResponse updateAppointment(Integer appointmentId, AppointmentUpdateRequest request) {
        Appointment appointment = getAppointmentEntity(appointmentId);
        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found"));
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found"));

        boolean exists = appointmentRepository
                .existsByPatientPatientIdAndDoctorDoctorIdAndAppointmentDateAndAppointmentTimeAndAppointmentIdNot(
                        patient.getPatientId(),
                        doctor.getDoctorId(),
                        request.getAppointmentDate(),
                        request.getAppointmentTime(),
                        appointmentId
                );
        if (exists) {
            throw new BadRequestException("Appointment slot already exists");
        }

        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDate(request.getAppointmentDate());
        appointment.setAppointmentTime(request.getAppointmentTime());
        if (request.getStatus() != null && !request.getStatus().isBlank()) {
            appointment.setStatus(request.getStatus());
        }
        return toResponse(appointmentRepository.save(appointment));
    }

    public void deleteAppointment(Integer appointmentId) {
        Appointment appointment = getAppointmentEntity(appointmentId);
        appointmentRepository.delete(appointment);
    }

    @Transactional(readOnly = true)
    public List<AppointmentResponse> getTodayAppointments() {
        LocalDate today = LocalDate.now();
        return appointmentRepository.findByAppointmentDate(today).stream().map(this::toResponse)
                .collect(Collectors.toList());
    }

    private Appointment getAppointmentEntity(Integer appointmentId) {
        return appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found"));
    }

    private AppointmentResponse toResponse(Appointment appointment) {
        return new AppointmentResponse(appointment.getAppointmentId(), appointment.getPatient().getPatientId(),
                appointment.getPatient().getName(), appointment.getDoctor().getDoctorId(),
                appointment.getDoctor().getName(), appointment.getAppointmentDate(), appointment.getAppointmentTime(),
                appointment.getStatus());
    }
}
