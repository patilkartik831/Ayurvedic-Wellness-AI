
export enum DoshaType {
  Vata = 'Vata',
  Pitta = 'Pitta',
  Kapha = 'Kapha',
  Tridosha = 'Tridosha'
}

export enum UserRole {
  PATIENT = 'PATIENT',
  DOCTOR = 'DOCTOR'
}

export interface Question {
  id: number;
  text: string;
  category: string;
  options: {
    text: string;
    dosha: DoshaType;
  }[];
}

export interface AvailableSlot {
  date: string;
  times: string[];
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  location: string;
  experience: number;
  rating: number;
  imageUrl: string;
  available: boolean;
  email?: string;
  availableSlots?: AvailableSlot[];
}

export interface Medicine {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  benefits: string;
  imageUrl: string;
}

export interface DoshaScore {
  [DoshaType.Vata]: number;
  [DoshaType.Pitta]: number;
  [DoshaType.Kapha]: number;
}

export interface Appointment {
  id: string;
  patientId: number; 
  patientName: string;
  doctorId: number;
  time: string;
  date: string;
  status: 'Scheduled' | 'Completed';
}

export interface Prescription {
  id: string;
  appointmentId: string;
  patientId: number;
  doctorId: number;
  medicines: string;
  advice: string;
  date: string;
}

export enum ViewState {
  HOME = 'HOME',
  QUIZ = 'QUIZ',
  RESULTS = 'RESULTS',
  DOCTORS = 'DOCTORS',
  SYMPTOM_CHECKER = 'SYMPTOM_CHECKER',
  PROFILE = 'PROFILE',
  MEDICINE_SHOP = 'MEDICINE_SHOP',
  VIDEO_CALL = 'VIDEO_CALL',
  DOCTOR_DASHBOARD = 'DOCTOR_DASHBOARD'
}

export interface User {
  id: number;
  email: string;
  name?: string;
  role: UserRole;
  specialty?: string;
  experience?: number;
}
