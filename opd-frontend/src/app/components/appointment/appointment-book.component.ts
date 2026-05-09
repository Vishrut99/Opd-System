import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AppointmentService } from '../../services/appointment.service';
import { PatientService } from '../../services/patient.service';
import { DoctorService } from '../../services/doctor.service';
import { AppointmentResponse } from '../../models/appointment.model';
import { PatientResponse } from '../../models/patient.model';
import { DoctorResponse } from '../../models/doctor.model';

@Component({
  selector: 'app-appointment-book',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './appointment-book.component.html',
  styleUrl: './appointment-book.component.css'
})
export class AppointmentBookComponent implements OnInit {
  appointmentForm!: FormGroup;
  appointments: AppointmentResponse[] = [];
  patients: PatientResponse[] = [];
  doctors: DoctorResponse[] = [];
  loading = false;
  submitted = false;
  errorMessage = '';
  successMessage = '';
  showForm = false;
  selectedDate = '';
  editingId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private appointmentService: AppointmentService,
    private patientService: PatientService,
    private doctorService: DoctorService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadPatients();
    this.loadDoctors();
    this.loadTodayAppointments();
  }

  initializeForm(): void {
    this.appointmentForm = this.fb.group({
      patientId: ['', Validators.required],
      doctorId: ['', Validators.required],
      appointmentDate: ['', [Validators.required, this.futureDateValidator.bind(this)]],
      appointmentTime: ['', [Validators.required, this.businessHoursValidator.bind(this)]]
    });
  }

  futureDateValidator(control: any): { [key: string]: any } | null {
    if (!control.value) return null;

    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return selectedDate >= today ? null : { pastDate: true };
  }

  businessHoursValidator(control: any): { [key: string]: any } | null {
    if (!control.value) return null;

    const [hours] = control.value.split(':');
    const hour = parseInt(hours, 10);

    return hour >= 9 && hour < 18 ? null : { invalidHours: true };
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

  loadDoctors(): void {
    this.doctorService.getAllDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
      },
      error: (err) => {
        console.error('Error loading doctors:', err);
      }
    });
  }

  loadTodayAppointments(): void {
    this.loading = true;
    this.appointmentService.getTodayAppointments().subscribe({
      next: (data) => {
        this.appointments = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading appointments:', err);
        this.errorMessage = 'Failed to load appointments.';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.appointmentForm.invalid) {
      return;
    }

    this.loading = true;
    const formData = this.appointmentForm.value;

    this.appointmentService.createAppointment(formData).subscribe({
      next: (response) => {
        this.successMessage = 'Appointment booked successfully!';
        this.appointmentForm.reset();
        this.submitted = false;
        this.showForm = false;
        this.loadTodayAppointments();
        this.loading = false;
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (err) => {
        console.error('Error:', err);
        this.errorMessage = err.error?.message || 'Failed to book appointment.';
        this.loading = false;
      }
    });
  }

  filterByDate(): void {
    if (!this.selectedDate) {
      this.loadTodayAppointments();
      return;
    }

    this.loading = true;
    this.appointmentService.getAllAppointments().subscribe({
      next: (data) => {
        this.appointments = data.filter(
          (apt) => apt.appointmentDate === this.selectedDate
        );
        this.loading = false;
      },
      error: (err) => {
        console.error('Error:', err);
        this.loading = false;
      }
    });
  }

  markComplete(id: number): void {
    this.appointmentService.updateAppointmentStatus(id, 'COMPLETED').subscribe({
      next: () => {
        this.successMessage = 'Appointment marked as completed!';
        this.loadTodayAppointments();
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (err) => {
        console.error('Error:', err);
        this.errorMessage = 'Failed to update appointment.';
      }
    });
  }

  cancelAppointment(id: number): void {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      this.appointmentService.updateAppointmentStatus(id, 'CANCELLED').subscribe({
        next: () => {
          this.successMessage = 'Appointment cancelled!';
          this.loadTodayAppointments();
          setTimeout(() => (this.successMessage = ''), 3000);
        },
        error: (err) => {
          console.error('Error:', err);
          this.errorMessage = 'Failed to cancel appointment.';
        }
      });
    }
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.appointmentForm.reset();
      this.submitted = false;
    }
  }

  getPatientName(patientId: number): string {
    const patient = this.patients.find((p) => p.id === patientId);
    return patient ? patient.name : 'Unknown';
  }

  getDoctorName(doctorId: number): string {
    const doctor = this.doctors.find((d) => d.id === doctorId);
    return doctor ? doctor.name : 'Unknown';
  }

  get f() {
    return this.appointmentForm.controls;
  }
}
