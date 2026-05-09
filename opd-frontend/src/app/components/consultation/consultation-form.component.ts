import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConsultationService } from '../../services/consultation.service';
import { AppointmentService } from '../../services/appointment.service';
import { PatientService } from '../../services/patient.service';
import { ConsultationResponse } from '../../models/consultation.model';
import { AppointmentResponse } from '../../models/appointment.model';
import { PatientResponse } from '../../models/patient.model';

@Component({
  selector: 'app-consultation-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './consultation-form.component.html',
  styleUrl: './consultation-form.component.css'
})
export class ConsultationFormComponent implements OnInit {
  consultationForm!: FormGroup;
  consultations: ConsultationResponse[] = [];
  pendingAppointments: AppointmentResponse[] = [];
  patients: PatientResponse[] = [];
  loading = false;
  submitted = false;
  errorMessage = '';
  successMessage = '';
  showForm = false;
  selectedPatientId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private consultationService: ConsultationService,
    private appointmentService: AppointmentService,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadPatients();
    this.loadPendingAppointments();
    this.loadConsultations();
  }

  initializeForm(): void {
    this.consultationForm = this.fb.group({
      appointmentId: ['', Validators.required],
      vitalField1: ['', Validators.required],
      vitalField1Value: ['', Validators.required],
      vitalField2: ['', Validators.required],
      vitalField2Value: ['', Validators.required],
      notes: ['', Validators.required]
    });
  }

  loadPatients(): void {
    this.patientService.getAllPatients().subscribe({
      next: (data) => {
        this.patients = data;
      },
      error: (err) => {
        console.error('Error loading patients:', err);
      }
    });
  }

  loadPendingAppointments(): void {
    this.appointmentService.getAllAppointments().subscribe({
      next: (data) => {
        this.pendingAppointments = data.filter((apt) => apt.status === 'SCHEDULED' || apt.status === 'COMPLETED');
      },
      error: (err) => {
        console.error('Error loading appointments:', err);
      }
    });
  }

  loadConsultations(): void {
    this.loading = true;
    this.consultationService.getAllConsultations().subscribe({
      next: (data) => {
        this.consultations = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading consultations:', err);
        this.errorMessage = 'Failed to load consultations.';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.consultationForm.invalid) {
      return;
    }

    this.loading = true;
    const formData = this.consultationForm.value;

    this.consultationService.createConsultation(formData).subscribe({
      next: (response) => {
        this.successMessage = 'Consultation recorded successfully!';
        this.consultationForm.reset();
        this.submitted = false;
        this.showForm = false;
        this.loadConsultations();
        this.loadPendingAppointments();
        this.loading = false;
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (err) => {
        console.error('Error:', err);
        this.errorMessage = err.error?.message || 'Failed to record consultation.';
        this.loading = false;
      }
    });
  }

  filterConsultationsByPatient(): void {
    this.loading = true;
    if (this.selectedPatientId) {
      this.consultationService.getConsultationsByPatient(this.selectedPatientId).subscribe({
        next: (data) => {
          this.consultations = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error:', err);
          this.loading = false;
        }
      });
    } else {
      this.loadConsultations();
    }
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.consultationForm.reset();
      this.submitted = false;
    }
  }

  getPatientName(patientId: number): string {
    const patient = this.patients.find((p) => p.id === patientId);
    return patient ? patient.name : 'Unknown';
  }

  getAppointmentDetails(appointmentId: number): { date: string; patientId: number } | null {
    const apt = this.pendingAppointments.find((a) => a.id === appointmentId);
    if (apt) {
      return {
        date: apt.appointmentDate,
        patientId: apt.patientId
      };
    }
    return null;
  }

  get f() {
    return this.consultationForm.controls;
  }
}
