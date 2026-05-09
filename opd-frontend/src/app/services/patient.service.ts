import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Patient, PatientCreateRequest, PatientResponse } from '../models/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  constructor(private apiService: ApiService) {}

  createPatient(patient: PatientCreateRequest): Observable<PatientResponse> {
    return this.apiService.post<PatientResponse>('/patients', patient);
  }

  getAllPatients(): Observable<PatientResponse[]> {
    return this.apiService.get<PatientResponse[]>('/patients');
  }

  getPatientById(id: number): Observable<PatientResponse> {
    return this.apiService.get<PatientResponse>(`/patients/${id}`);
  }

  searchPatients(query: string): Observable<PatientResponse[]> {
    return this.apiService.get<PatientResponse[]>(`/patients/search?name=${query}`);
  }

  searchPatientsByPhone(phone: string): Observable<PatientResponse[]> {
    return this.apiService.get<PatientResponse[]>(`/patients/search?phone=${phone}`);
  }

  updatePatient(id: number, patient: Partial<PatientCreateRequest>): Observable<PatientResponse> {
    return this.apiService.put<PatientResponse>(`/patients/${id}`, patient);
  }

  deletePatient(id: number): Observable<any> {
    return this.apiService.delete<any>(`/patients/${id}`);
  }
}
