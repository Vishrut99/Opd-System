import { Routes } from '@angular/router';
import { PatientRegisterComponent } from './components/patient/patient-register.component';
import { AppointmentBookComponent } from './components/appointment/appointment-book.component';
import { ConsultationFormComponent } from './components/consultation/consultation-form.component';

export const routes: Routes = [
  { path: '', redirectTo: '/patients', pathMatch: 'full' },
  { path: 'patients', component: PatientRegisterComponent },
  { path: 'appointments', component: AppointmentBookComponent },
  { path: 'consultations', component: ConsultationFormComponent },
  { path: '**', redirectTo: '/patients' }
];
