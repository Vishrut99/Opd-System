package com.opd.backend.repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.opd.backend.entity.Appointment;

public interface AppointmentRepository extends JpaRepository<Appointment, Integer> {
    List<Appointment> findByAppointmentDate(LocalDate appointmentDate);

    boolean existsByPatientPatientIdAndDoctorDoctorIdAndAppointmentDateAndAppointmentTime(Integer patientId,
                                                                                          Integer doctorId, LocalDate appointmentDate, LocalTime appointmentTime);

    boolean existsByPatientPatientIdAndDoctorDoctorIdAndAppointmentDateAndAppointmentTimeAndAppointmentIdNot(
            Integer patientId,
            Integer doctorId,
            LocalDate appointmentDate,
            LocalTime appointmentTime,
            Integer appointmentId
    );
}
