import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PatientService } from '../../services/patient.service';
import { PatientResponse } from '../../models/patient.model';

@Component({
  selector: 'app-patient-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './patient-register.component.html',
  styleUrl: './patient-register.component.css'
})
export class PatientRegisterComponent implements OnInit {
  patientForm!: FormGroup;
  patients: PatientResponse[] = [];
  filteredPatients: PatientResponse[] = [];
  loading = false;
  submitted = false;
  errorMessage = '';
  successMessage = '';
  searchQuery = '';
  editingId: number | null = null;
  showForm = false;

  constructor(private fb: FormBuilder, private patientService: PatientService) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadPatients();
  }

  initializeForm(): void {
    this.patientForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      gender: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(1), Validators.max(150)]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]]
    });
  }

  loadPatients(): void {
    this.loading = true;
    this.patientService.getAllPatients().subscribe({
      next: (data) => {
        this.patients = data;
        this.filteredPatients = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading patients:', err);
        this.errorMessage = 'Failed to load patients. Please try again.';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.patientForm.invalid) {
      return;
    }

    this.loading = true;
    const formData = this.patientForm.value;

    const request = this.editingId
      ? this.patientService.updatePatient(this.editingId, formData)
      : this.patientService.createPatient(formData);

    request.subscribe({
      next: (response) => {
        this.successMessage = this.editingId
          ? 'Patient updated successfully!'
          : 'Patient registered successfully!';
        this.patientForm.reset();
        this.submitted = false;
        this.editingId = null;
        this.showForm = false;
        this.loadPatients();
        this.loading = false;
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (err) => {
        console.error('Error:', err);
        this.errorMessage =
          err.error?.message || 'An error occurred. Please try again.';
        this.loading = false;
      }
    });
  }

  searchPatients(): void {
    if (!this.searchQuery.trim()) {
      this.filteredPatients = this.patients;
      return;
    }

    this.loading = true;
    this.patientService.searchPatients(this.searchQuery).subscribe({
      next: (data) => {
        this.filteredPatients = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Search error:', err);
        this.filteredPatients = [];
        this.loading = false;
      }
    });
  }

  editPatient(patient: PatientResponse): void {
    this.editingId = patient.id;
    this.patientForm.patchValue({
      name: patient.name,
      gender: patient.gender,
      age: patient.age,
      phoneNumber: patient.phoneNumber
    });
    this.showForm = true;
  }

  deletePatient(id: number): void {
    if (confirm('Are you sure you want to delete this patient?')) {
      this.patientService.deletePatient(id).subscribe({
        next: () => {
          this.successMessage = 'Patient deleted successfully!';
          this.loadPatients();
          setTimeout(() => (this.successMessage = ''), 3000);
        },
        error: (err) => {
          console.error('Error deleting patient:', err);
          this.errorMessage = 'Failed to delete patient.';
        }
      });
    }
  }

  resetForm(): void {
    this.patientForm.reset();
    this.submitted = false;
    this.editingId = null;
    this.showForm = false;
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  get f() {
    return this.patientForm.controls;
  }
}
