package com.opd.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ConsultationCreateRequest {

    @NotNull(message = "Appointment ID is required")
    private Integer appointmentId;

    @NotBlank(message = "Vital field 1 is required")
    @Size(max = 50, message = "Vital field 1 must be at most 50 characters")
    private String vitalField1;

    @NotBlank(message = "Vital field 1 value is required")
    @Size(max = 100, message = "Vital field 1 value must be at most 100 characters")
    private String vitalField1Value;

    @NotBlank(message = "Vital field 2 is required")
    @Size(max = 50, message = "Vital field 2 must be at most 50 characters")
    private String vitalField2;

    @NotBlank(message = "Vital field 2 value is required")
    @Size(max = 100, message = "Vital field 2 value must be at most 100 characters")
    private String vitalField2Value;

    private String notes;
}
