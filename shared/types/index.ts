/**
 * Shared Type Definitions
 * Common interfaces and types used across all dashboard modules
 */

// User and Authentication Types
export type UserRole = "doctor" | "receptionist" | "pharmacy" | "admin" | "laboratory";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  permissions?: string[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token?: string;
}

// Patient Types
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  phone: string;
  email?: string;
  address?: string;
  medicalHistory?: MedicalRecord[];
  createdAt: string;
  updatedAt: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  date: string;
  diagnosis: string;
  symptoms: string[];
  prescription?: Prescription;
  notes?: string;
  doctorId: string;
  doctorName: string;
}

// Appointment Types
export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: "scheduled" | "in-progress" | "completed" | "cancelled";
  reason?: string;
  notes?: string;
}

// Prescription Types
export interface Prescription {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  medicines: PrescriptionMedicine[];
  instructions?: string;
  followUpDate?: string;
}

export interface PrescriptionMedicine {
  id: string;
  medicineId: string;
  medicineName: string;
  dosage: string;
  frequency: string;
  duration: string;
  quantity: number;
  instructions?: string;
}

// Medicine Types
export interface Medicine {
  id: string;
  name: string;
  genericName?: string;
  manufacturer?: string;
  category: string;
  price: number;
  stock: number;
  expiryDate?: string;
  barcode?: string;
  description?: string;
}

// Order Types
export interface Order {
  id: string;
  prescriptionId: string;
  patientId: string;
  patientName: string;
  medicines: OrderItem[];
  totalAmount: number;
  status: "pending" | "processing" | "ready" | "completed" | "cancelled";
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  medicineId: string;
  medicineName: string;
  quantity: number;
  price: number;
  subtotal: number;
}

// Analytics Types
export interface DashboardStats {
  totalPatients: number;
  totalAppointments: number;
  totalRevenue: number;
  activeConsultations: number;
}

export interface AnalyticsData {
  date: string;
  value: number;
  label?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Common UI Types
export interface SelectOption {
  value: string | number;
  label: string;
}

export interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: T) => React.ReactNode;
}

