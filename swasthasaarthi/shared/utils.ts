// Shared utility functions for SwasthaSaarthi system

import { FraudFlag } from './types';

// Aadhaar validation (mock implementation for demo)
export const validateAadhaar = (aadhaarNumber: string): boolean => {
  // Mock validation - in real implementation, this would use actual Aadhaar validation
  const cleanAadhaar = aadhaarNumber.replace(/\s/g, '');
  return cleanAadhaar.length === 12 && /^\d{12}$/.test(cleanAadhaar);
};

// Mobile number validation
export const validateMobileNumber = (mobileNumber: string): boolean => {
  const cleanMobile = mobileNumber.replace(/\s/g, '');
  return /^[6-9]\d{9}$/.test(cleanMobile);
};

// Format Aadhaar number with spaces
export const formatAadhaar = (aadhaarNumber: string): string => {
  const clean = aadhaarNumber.replace(/\s/g, '');
  return clean.replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3');
};

// Format mobile number
export const formatMobileNumber = (mobileNumber: string): string => {
  const clean = mobileNumber.replace(/\s/g, '');
  return clean.replace(/(\d{5})(\d{5})/, '$1 $2');
};

// Generate random OTP (for demo)
export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Validate OTP format
export const validateOTP = (otp: string): boolean => {
  return /^\d{6}$/.test(otp);
};

// Date formatting utilities
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
};

export const formatDateTime = (date: Date): string => {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const formatTime = (date: Date): string => {
  return new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
};

// Age calculation
export const calculateAge = (birthDate: Date): number => {
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    return age - 1;
  }
  return age;
};

// ID generation utilities
export const generateId = (prefix?: string): string => {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 8);
  return prefix ? `${prefix}_${timestamp}_${randomStr}` : `${timestamp}_${randomStr}`;
};

export const generatePatientId = (): string => generateId('PAT');
export const generateDoctorId = (): string => generateId('DOC');
export const generateAdminId = (): string => generateId('ADM');
export const generateAppointmentId = (): string => generateId('APT');
export const generatePrescriptionId = (): string => generateId('PRX');
export const generateVisitId = (): string => generateId('VST');

// Fraud detection utilities
export const detectFraudPatterns = (data: any): FraudFlag[] => {
  const flags: FraudFlag[] = [];
  
  // Mock fraud detection logic
  // In real implementation, this would use ML models and complex algorithms
  
  return flags;
};

// Medicine name standardization
export const standardizeMedicineName = (name: string): string => {
  return name
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

// Dosage validation
export const validateDosage = (dosage: string): boolean => {
  // Basic dosage format validation (e.g., "500mg", "1 tablet", "5ml")
  return /^[\d.]+\s*(mg|g|ml|tablet|capsule|drop)s?$/i.test(dosage);
};

// Frequency validation
export const validateFrequency = (frequency: string): boolean => {
  // Basic frequency validation (e.g., "twice daily", "3 times a day", "every 8 hours")
  const validPatterns = [
    /^\d+\s*times?\s*(a\s*day|daily)$/i,
    /^(once|twice|thrice)\s*daily$/i,
    /^every\s*\d+\s*hours?$/i,
    /^as\s*needed$/i,
  ];
  
  return validPatterns.some(pattern => pattern.test(frequency));
};

// Duration validation
export const validateDuration = (duration: string): boolean => {
  // Basic duration validation (e.g., "7 days", "2 weeks", "1 month")
  return /^\d+\s*(day|week|month)s?$/i.test(duration);
};

// Search and filter utilities
export const searchItems = <T>(
  items: T[],
  searchTerm: string,
  searchFields: (keyof T)[]
): T[] => {
  if (!searchTerm.trim()) return items;
  
  const lowercaseSearch = searchTerm.toLowerCase();
  
  return items.filter(item =>
    searchFields.some(field => {
      const value = item[field];
      return typeof value === 'string' && 
             value.toLowerCase().includes(lowercaseSearch);
    })
  );
};

// Pagination utilities
export const paginate = <T>(
  items: T[],
  page: number,
  limit: number
): { data: T[]; pagination: any } => {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const data = items.slice(startIndex, endIndex);
  
  return {
    data,
    pagination: {
      page,
      limit,
      total: items.length,
      totalPages: Math.ceil(items.length / limit),
    },
  };
};

// Color utilities for charts and UI
export const getStatusColor = (status: string): string => {
  const statusColors: Record<string, string> = {
    completed: '#50E3C2',
    scheduled: '#4A90E2',
    cancelled: '#D0021B',
    'no-show': '#F5A623',
    'in-progress': '#7ED321',
    pending: '#7F8C8D',
  };
  
  return statusColors[status.toLowerCase()] || '#7F8C8D';
};

export const getSeverityColor = (severity: 'low' | 'medium' | 'high'): string => {
  const severityColors = {
    low: '#F5A623',
    medium: '#FF6B35',
    high: '#D0021B',
  };
  
  return severityColors[severity];
};

// Local storage utilities (for web apps)
export const storage = {
  set: (key: string, value: any): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },
  
  get: <T>(key: string, defaultValue?: T): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue || null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue || null;
    }
  },
  
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  },
  
  clear: (): void => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  },
};

// Async storage utilities (for React Native)
export const asyncStorage = {
  set: async (key: string, value: any): Promise<void> => {
    try {
      // This would use AsyncStorage from React Native
      // await AsyncStorage.setItem(key, JSON.stringify(value));
      console.log(`Setting ${key}:`, value);
    } catch (error) {
      console.error('Error saving to AsyncStorage:', error);
    }
  },
  
  get: async <T>(key: string, defaultValue?: T): Promise<T | null> => {
    try {
      // This would use AsyncStorage from React Native
      // const item = await AsyncStorage.getItem(key);
      // return item ? JSON.parse(item) : defaultValue || null;
      return defaultValue || null;
    } catch (error) {
      console.error('Error reading from AsyncStorage:', error);
      return defaultValue || null;
    }
  },
  
  remove: async (key: string): Promise<void> => {
    try {
      // This would use AsyncStorage from React Native
      // await AsyncStorage.removeItem(key);
      console.log(`Removing ${key}`);
    } catch (error) {
      console.error('Error removing from AsyncStorage:', error);
    }
  },
};

// Error handling utilities
export const handleApiError = (error: any): string => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  
  if (error.message) {
    return error.message;
  }
  
  return 'An unexpected error occurred. Please try again.';
};

// Debounce utility for search inputs
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};