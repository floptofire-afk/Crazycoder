import React, { createContext, useContext, useState, useEffect } from 'react';

interface Doctor {
  id: string;
  username: string;
  email: string;
  name: string;
  specialization: string;
  licenseNumber: string;
  phcId: string;
  isActive: boolean;
}

interface AuthContextType {
  isAuthenticated: boolean;
  doctor: Doctor | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedDoctor = localStorage.getItem('doctor');
    const savedAuth = localStorage.getItem('isAuthenticated');
    
    if (savedDoctor && savedAuth === 'true') {
      setDoctor(JSON.parse(savedDoctor));
      setIsAuthenticated(true);
    }
    
    setLoading(false);
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    setLoading(true);
    
    try {
      // Mock authentication - in real implementation, this would call an API
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      
      // Mock doctor data - in real implementation, this would come from API
      const mockDoctors = [
        {
          id: 'DOC_001',
          username: 'dr.priya',
          email: 'priya.sharma@phc.gov.in',
          name: 'Dr. Priya Sharma',
          specialization: 'General Medicine',
          licenseNumber: 'MH12345',
          phcId: 'PHC_001',
          isActive: true,
        },
        {
          id: 'DOC_002',
          username: 'dr.rajesh',
          email: 'rajesh.gupta@phc.gov.in',
          name: 'Dr. Rajesh Gupta',
          specialization: 'Cardiology',
          licenseNumber: 'MH12346',
          phcId: 'PHC_001',
          isActive: true,
        },
      ];

      const foundDoctor = mockDoctors.find(
        d => d.username === username && password === 'doctor123' // Mock password
      );

      if (foundDoctor) {
        setDoctor(foundDoctor);
        setIsAuthenticated(true);
        
        // Save to localStorage
        localStorage.setItem('doctor', JSON.stringify(foundDoctor));
        localStorage.setItem('isAuthenticated', 'true');
        
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setDoctor(null);
    setIsAuthenticated(false);
    localStorage.removeItem('doctor');
    localStorage.removeItem('isAuthenticated');
  };

  const value: AuthContextType = {
    isAuthenticated,
    doctor,
    login,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};