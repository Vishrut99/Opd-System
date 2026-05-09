package com.opd.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.opd.backend.entity.Doctor;

public interface DoctorRepository extends JpaRepository<Doctor, Integer> {
}
