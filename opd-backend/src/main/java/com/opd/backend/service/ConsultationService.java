package com.opd.backend.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.opd.backend.dto.ConsultationCreateRequest;
import com.opd.backend.dto.ConsultationUpdateRequest;
import com.opd.backend.dto.ConsultationResponse;
import com.opd.backend.entity.Appointment;
import com.opd.backend.entity.Consultation;
import com.opd.backend.exception.BadRequestException;
import com.opd.backend.exception.ResourceNotFoundException;
import com.opd.backend.repository.AppointmentRepository;
import com.opd.backend.repository.ConsultationRepository;

@Service
@Transactional
public class ConsultationService {

    private final ConsultationRepository consultationRepository;
    private final AppointmentRepository appointmentRepository;

    public ConsultationService(ConsultationRepository consultationRepository,
                               AppointmentRepository appointmentRepository) {
        this.consultationRepository = consultationRepository;
        this.appointmentRepository = appointmentRepository;
    }

    public ConsultationResponse createConsultation(ConsultationCreateRequest request) {
        Appointment appointment = appointmentRepository.findById(request.getAppointmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found"));

        if (consultationRepository.existsByAppointmentAppointmentId(appointment.getAppointmentId())) {
            throw new BadRequestException("Consultation already exists for this appointment");
        }

        Consultation consultation = new Consultation();
        consultation.setAppointment(appointment);
        consultation.setVitalField1(request.getVitalField1());
        consultation.setVitalField1Value(request.getVitalField1Value());
        consultation.setVitalField2(request.getVitalField2());
        consultation.setVitalField2Value(request.getVitalField2Value());
        consultation.setNotes(request.getNotes());

        return toResponse(consultationRepository.save(consultation));
    }

    @Transactional(readOnly = true)
    public List<ConsultationResponse> getAllConsultations() {
        return consultationRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ConsultationResponse getConsultationById(Integer consultationId) {
        return toResponse(getConsultationEntity(consultationId));
    }

    public ConsultationResponse updateConsultation(Integer consultationId, ConsultationUpdateRequest request) {
        Consultation consultation = getConsultationEntity(consultationId);
        consultation.setVitalField1(request.getVitalField1());
        consultation.setVitalField1Value(request.getVitalField1Value());
        consultation.setVitalField2(request.getVitalField2());
        consultation.setVitalField2Value(request.getVitalField2Value());
        consultation.setNotes(request.getNotes());
        if (request.getStatus() != null && !request.getStatus().isBlank()) {
            consultation.setStatus(request.getStatus());
        }
        return toResponse(consultationRepository.save(consultation));
    }

    public void deleteConsultation(Integer consultationId) {
        Consultation consultation = getConsultationEntity(consultationId);
        consultationRepository.delete(consultation);
    }

    @Transactional(readOnly = true)
    public List<ConsultationResponse> getCompletedByPatient(Integer patientId) {
        return consultationRepository.findByAppointmentPatientPatientIdAndStatus(patientId, "Completed").stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    private Consultation getConsultationEntity(Integer consultationId) {
        return consultationRepository.findById(consultationId)
                .orElseThrow(() -> new ResourceNotFoundException("Consultation not found"));
    }

    private ConsultationResponse toResponse(Consultation consultation) {
        return new ConsultationResponse(consultation.getConsultationId(),
                consultation.getAppointment().getAppointmentId(),
                consultation.getAppointment().getPatient().getPatientId(),
                consultation.getAppointment().getDoctor().getDoctorId(), consultation.getVitalField1(),
                consultation.getVitalField1Value(), consultation.getVitalField2(), consultation.getVitalField2Value(),
                consultation.getNotes(), consultation.getStatus(), consultation.getCreatedAt());
    }
}
