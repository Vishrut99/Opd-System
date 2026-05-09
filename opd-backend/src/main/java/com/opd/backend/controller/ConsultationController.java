package com.opd.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RestController;

import com.opd.backend.dto.ConsultationCreateRequest;
import com.opd.backend.dto.ConsultationResponse;
import com.opd.backend.dto.ConsultationUpdateRequest;
import com.opd.backend.service.ConsultationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/consultations")
@Validated
public class ConsultationController {

    private final ConsultationService consultationService;

    public ConsultationController(ConsultationService consultationService) {
        this.consultationService = consultationService;
    }

    @PostMapping
    public ResponseEntity<ConsultationResponse> createConsultation(
            @Valid @RequestBody ConsultationCreateRequest request) {
        ConsultationResponse response = consultationService.createConsultation(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<ConsultationResponse>> getConsultations() {
        return ResponseEntity.ok(consultationService.getAllConsultations());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ConsultationResponse> getConsultationById(@PathVariable("id") Integer consultationId) {
        return ResponseEntity.ok(consultationService.getConsultationById(consultationId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ConsultationResponse> updateConsultation(
            @PathVariable("id") Integer consultationId,
            @Valid @RequestBody ConsultationUpdateRequest request
    ) {
        return ResponseEntity.ok(consultationService.updateConsultation(consultationId, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteConsultation(@PathVariable("id") Integer consultationId) {
        consultationService.deleteConsultation(consultationId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<ConsultationResponse>> getCompletedByPatient(@PathVariable Integer patientId) {
        return ResponseEntity.ok(consultationService.getCompletedByPatient(patientId));
    }
}
