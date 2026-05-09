import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Appointment, AppointmentCreateRequest, AppointmentResponse } from '../models/appointment.model';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  constructor(private apiService: ApiService) {}

  createAppointment(appointment: AppointmentCreateRequest): Observable<AppointmentResponse> {
    return this.apiService.post<AppointmentResponse>('/appointments', appointment);
  }

  getAllAppointments(): Observable<AppointmentResponse[]> {
    return this.apiService.get<AppointmentResponse[]>('/appointments');
  }

  getTodayAppointments(): Observable<AppointmentResponse[]> {
    return this.apiService.get<AppointmentResponse[]>('/appointments/today');
  }

  getAppointmentById(id: number): Observable<AppointmentResponse> {
    return this.apiService.get<AppointmentResponse>(`/appointments/${id}`);
  }

  updateAppointmentStatus(id: number, status: string): Observable<AppointmentResponse> {
    return this.apiService.put<AppointmentResponse>(`/appointments/${id}`, { status });
  }

  deleteAppointment(id: number): Observable<any> {
    return this.apiService.delete<any>(`/appointments/${id}`);
  }
}
