package com.opd.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PatientResponse {

    private Integer patientId;
    private String name;
    private String gender;
    private Integer age;
    private String phoneNumber;
}
