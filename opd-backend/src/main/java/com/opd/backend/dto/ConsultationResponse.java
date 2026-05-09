package com.opd.backend.dto;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ConsultationResponse {

    private Integer consultationId;
    private Integer appointmentId;
    private Integer patientId;
    private Integer doctorId;
    private String vitalField1;
    private String vitalField1Value;
    private String vitalField2;
    private String vitalField2Value;
    private String notes;
    private String status;
    private LocalDateTime createdAt;
}
