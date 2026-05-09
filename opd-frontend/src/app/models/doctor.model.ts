export interface Doctor {
  id?: number;
  name: string;
  specialization?: string;
  phone?: string;
}

export interface DoctorResponse {
  id: number;
  name: string;
  specialization?: string;
  phone?: string;
}
