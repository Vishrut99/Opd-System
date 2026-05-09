package com.opd.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.opd.backend.entity.Patient;

public interface PatientRepository extends JpaRepository<Patient, Integer> {
    List<Patient> findByNameContainingIgnoreCaseOrPhoneNumberContaining(String name, String phoneNumber);
}
