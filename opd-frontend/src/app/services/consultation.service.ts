import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Consultation, ConsultationCreateRequest, ConsultationResponse, ConsultationWithPatient } from '../models/consultation.model';

@Injectable({
  providedIn: 'root'
})
export class ConsultationService {
  constructor(private apiService: ApiService) {}

  createConsultation(consultation: ConsultationCreateRequest): Observable<ConsultationResponse> {
    return this.apiService.post<ConsultationResponse>('/consultations', consultation);
  }

  getAllConsultations(): Observable<ConsultationResponse[]> {
    return this.apiService.get<ConsultationResponse[]>('/consultations');
  }

  getConsultationById(id: number): Observable<ConsultationResponse> {
    return this.apiService.get<ConsultationResponse>(`/consultations/${id}`);
  }

  getConsultationsByPatient(patientId: number): Observable<ConsultationResponse[]> {
    return this.apiService.get<ConsultationResponse[]>(`/consultations/patient/${patientId}`);
  }

  updateConsultationStatus(id: number, status: string): Observable<ConsultationResponse> {
    return this.apiService.put<ConsultationResponse>(`/consultations/${id}`, { status });
  }

  deleteConsultation(id: number): Observable<any> {
    return this.apiService.delete<any>(`/consultations/${id}`);
  }
}
