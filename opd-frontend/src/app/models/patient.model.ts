export interface Patient {
  id?: number;
  name: string;
  gender: string;
  age: number;
  phoneNumber: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PatientCreateRequest {
  name: string;
  gender: string;
  age: number;
  phoneNumber: string;
}

export interface PatientResponse {
  id: number;
  name: string;
  gender: string;
  age: number;
  phoneNumber: string;
  createdAt: string;
  updatedAt: string;
}
