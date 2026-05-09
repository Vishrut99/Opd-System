import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { DoctorResponse } from '../models/doctor.model';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  constructor(private apiService: ApiService) {}

  getAllDoctors(): Observable<DoctorResponse[]> {
    return this.apiService.get<DoctorResponse[]>('/doctors');
  }

  getDoctorById(id: number): Observable<DoctorResponse> {
    return this.apiService.get<DoctorResponse>(`/doctors/${id}`);
  }
}
