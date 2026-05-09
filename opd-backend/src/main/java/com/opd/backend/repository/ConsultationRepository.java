package com.opd.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.opd.backend.entity.Consultation;

public interface ConsultationRepository extends JpaRepository<Consultation, Integer> {
    boolean existsByAppointmentAppointmentId(Integer appointmentId);

    List<Consultation> findByAppointmentPatientPatientIdAndStatus(Integer patientId, String status);
}
