export interface Consultation {
  id?: number;
  appointmentId: number;
  vitalField1?: string;
  vitalField1Value?: string;
  vitalField2?: string;
  vitalField2Value?: string;
  notes?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ConsultationCreateRequest {
  appointmentId: number;
  vitalField1: string;
  vitalField1Value: string;
  vitalField2: string;
  vitalField2Value: string;
  notes: string;
}

export interface ConsultationResponse {
  id: number;
  appointmentId: number;
  vitalField1: string;
  vitalField1Value: string;
  vitalField2: string;
  vitalField2Value: string;
  notes: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface ConsultationWithPatient extends ConsultationResponse {
  patientName?: string;
  appointmentDate?: string;
}
