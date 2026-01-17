
export enum AnimalType {
  DOG = 'DOG',
  CAT = 'CAT',
  COW = 'COW',
  OTHER = 'OTHER'
}

export enum ReportStatus {
  REPORTED = 'REPORTED',
  ACCEPTED = 'ACCEPTED',
  RESCUED = 'RESCUED',
  TREATED = 'TREATED'
}

export interface Location {
  lat: number;
  lng: number;
  address?: string;
}

export interface EmergencyReport {
  id: string;
  photo: string; // base64
  animalType: AnimalType;
  notes: string;
  location: Location;
  status: ReportStatus;
  timestamp: number;
  aiAnalysis?: string;
  reporterId: string;
}

export type UserRole = 'CITIZEN' | 'VOLUNTEER' | 'NGO' | 'VET';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization?: string;
}
