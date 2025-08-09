import React, { createContext, useContext, useState, useEffect } from 'react';

interface Admin {
  id: string;
  username: string;
  email: string;
  name: string;
  permissions: AdminPermission[];
  phcIds: string[];
}

interface AdminPermission {
  resource: string;
  actions: ('read' | 'write' | 'delete')[];
}

interface AuthContextType {
  isAuthenticated: boolean;
  admin: Admin | null;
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
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedAdmin = localStorage.getItem('admin');
    const savedAuth = localStorage.getItem('isAuthenticated');
    
    if (savedAdmin && savedAuth === 'true') {
      setAdmin(JSON.parse(savedAdmin));
      setIsAuthenticated(true);
    }
    
    setLoading(false);
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    setLoading(true);
    
    try {
      // Mock authentication - in real implementation, this would call an API
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      
      // Mock admin data - in real implementation, this would come from API
      const mockAdmins = [
        {
          id: 'ADM_001',
          username: 'admin.phc',
          email: 'admin@phc.gov.in',
          name: 'Dr. Suresh Verma',
          permissions: [
            { resource: 'patients', actions: ['read', 'write', 'delete'] },
            { resource: 'visits', actions: ['read', 'write'] },
            { resource: 'reports', actions: ['read', 'write'] },
            { resource: 'analytics', actions: ['read'] },
          ],
          phcIds: ['PHC_001', 'PHC_002'],
        },
        {
          id: 'ADM_002',
          username: 'admin.district',
          email: 'district.admin@health.gov.in',
          name: 'Dr. Meera Patel',
          permissions: [
            { resource: 'patients', actions: ['read'] },
            { resource: 'visits', actions: ['read'] },
            { resource: 'reports', actions: ['read', 'write'] },
            { resource: 'analytics', actions: ['read'] },
          ],
          phcIds: ['PHC_001', 'PHC_002', 'PHC_003', 'PHC_004'],
        },
      ];

      const foundAdmin = mockAdmins.find(
        a => a.username === username && password === 'admin123' // Mock password
      );

      if (foundAdmin) {
        setAdmin(foundAdmin);
        setIsAuthenticated(true);
        
        // Save to localStorage
        localStorage.setItem('admin', JSON.stringify(foundAdmin));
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
    setAdmin(null);
    setIsAuthenticated(false);
    localStorage.removeItem('admin');
    localStorage.removeItem('isAuthenticated');
  };

  const value: AuthContextType = {
    isAuthenticated,
    admin,
    login,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};