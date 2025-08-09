// Shared TypeScript types for SwasthaSaarthi system

export interface User {
  id: string;
  role: 'patient' | 'doctor' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

export interface Patient extends User {
  aadhaarNumber: string; // Mock for demo
  mobileNumber: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  address: string;
  emergencyContact: string;
  medicalHistory: string[];
  isVerified: boolean;
}

export interface Doctor extends User {
  username: string;
  email: string;
  name: string;
  specialization: string;
  licenseNumber: string;
  phcId: string;
  isActive: boolean;
}

export interface Admin extends User {
  username: string;
  email: string;
  name: string;
  permissions: AdminPermission[];
  phcIds: string[]; // PHCs this admin can manage
}

export interface AdminPermission {
  resource: string;
  actions: ('read' | 'write' | 'delete')[];
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  phcId: string;
  scheduledDate: Date;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show';
  symptoms: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Prescription {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentId: string;
  diagnosis: string;
  medicines: Medicine[];
  instructions: string;
  createdAt: Date;
  blockchainHash?: string; // Optional blockchain verification
}

export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  quantity: number;
  instructions?: string;
}

export interface MedicineStock {
  id: string;
  medicineId: string;
  medicineName: string;
  phcId: string;
  currentStock: number;
  minThreshold: number;
  maxCapacity: number;
  expiryDate: Date;
  batchNumber: string;
  lastUpdated: Date;
}

export interface PHC {
  id: string;
  name: string;
  address: string;
  contactNumber: string;
  adminId: string;
  capacity: number;
  currentLoad: number;
  operatingHours: {
    open: string;
    close: string;
  };
  services: string[];
}

export interface Visit {
  id: string;
  patientId: string;
  doctorId: string;
  phcId: string;
  appointmentId?: string;
  visitDate: Date;
  diagnosis: string;
  prescriptionId?: string;
  status: 'completed' | 'in-progress';
  fraudFlags: FraudFlag[];
}

export interface FraudFlag {
  type: 'duplicate_aadhaar' | 'suspicious_pattern' | 'invalid_prescription' | 'stock_mismatch';
  severity: 'low' | 'medium' | 'high';
  description: string;
  flaggedAt: Date;
}

export interface Analytics {
  diseasetrends: DiseaseTrend[];
  medicineUsage: MedicineUsage[];
  patientDemographics: PatientDemographics;
  fraudAlerts: FraudAlert[];
}

export interface DiseaseTrend {
  disease: string;
  count: number;
  period: string;
  trend: 'increasing' | 'decreasing' | 'stable';
}

export interface MedicineUsage {
  medicineName: string;
  quantity: number;
  period: string;
  phcId: string;
}

export interface PatientDemographics {
  ageGroups: { range: string; count: number; percentage: number }[];
  genderDistribution: { gender: string; count: number; percentage: number }[];
  locationDistribution: { area: string; count: number; percentage: number }[];
}

export interface FraudAlert {
  id: string;
  type: FraudFlag['type'];
  severity: FraudFlag['severity'];
  description: string;
  affectedEntity: string;
  detectedAt: Date;
  resolved: boolean;
}

export interface Report {
  id: string;
  type: 'patient_visits' | 'medicine_usage' | 'fraud_detection' | 'performance';
  generatedBy: string;
  generatedAt: Date;
  period: {
    start: Date;
    end: Date;
  };
  data: any; // Flexible data structure based on report type
  format: 'pdf' | 'excel' | 'json';
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Authentication types
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface OTPRequest {
  mobileNumber: string;
  aadhaarNumber?: string; // For patient registration
}

export interface OTPVerification {
  mobileNumber: string;
  otp: string;
  aadhaarNumber?: string;
}

// Form types for UI components
export interface PatientRegistrationForm {
  aadhaarNumber: string;
  mobileNumber: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  address: string;
  emergencyContact: string;
}

export interface DoctorLoginForm {
  username: string;
  password: string;
}

export interface AppointmentBookingForm {
  doctorId: string;
  scheduledDate: string;
  scheduledTime: string;
  symptoms: string;
}

export interface PrescriptionForm {
  patientId: string;
  diagnosis: string;
  medicines: Omit<Medicine, 'id'>[];
  instructions: string;
}

// Navigation types for React Native
export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  PatientDashboard: undefined;
  BookAppointment: undefined;
  PrescriptionHistory: undefined;
  AppointmentDetails: { appointmentId: string };
  PrescriptionDetails: { prescriptionId: string };
};

// Theme types
export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    success: string;
    warning: string;
    error: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  typography: {
    h1: TextStyle;
    h2: TextStyle;
    h3: TextStyle;
    body: TextStyle;
    caption: TextStyle;
  };
}

interface TextStyle {
  fontSize: number;
  fontWeight: string;
  lineHeight: number;
}