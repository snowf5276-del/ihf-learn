import React, { createContext, useState, useEffect, ReactNode } from 'react';
import type { User } from '../types';
import { UserRole } from '../types';
import { getUserById, authenticateUser, requestRegistration, verifyOtpAndCreateUser, authenticateAdminByEmail } from '../services/api';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  loading: boolean;
  login: (email: string, pass: string) => Promise<User | null>;
  logout: () => void;
  startRegistration: (name: string, email: string, pass: string) => Promise<{ success: boolean; message: string }>;
  completeRegistration: (email: string, otp: string) => Promise<{ success: boolean; message: string }>;
  adminLogin: (email: string) => Promise<User | null>;
  refreshUser: (updatedUser: User) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLoggedIn = async () => {
      const userId = localStorage.getItem('ihflearn_user_id');
      if (userId) {
        try {
          // In a real app, this would be a fetch to /api/auth/me
          const loggedInUser = await getUserById(userId);
          if (loggedInUser) {
            setUser(loggedInUser);
          }
        } catch (error) {
          console.error("Failed to fetch user", error);
          localStorage.removeItem('ihflearn_user_id');
        }
      }
      setLoading(false);
    };
    checkLoggedIn();
  }, []);

  const login = async (email: string, pass: string): Promise<User | null> => {
    const foundUser = await authenticateUser(email, pass);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('ihflearn_user_id', foundUser.id);
      return foundUser;
    }
    return null;
  };

  const adminLogin = async (email: string): Promise<User | null> => {
    const foundUser = await authenticateAdminByEmail(email);
    if (foundUser) {
        setUser(foundUser);
        localStorage.setItem('ihflearn_user_id', foundUser.id);
        return foundUser;
    }
    return null;
  };

  const startRegistration = async (name: string, email: string, pass: string): Promise<{ success: boolean; message: string; }> => {
    return await requestRegistration({ name, email, password: pass });
  };

  const completeRegistration = async (email: string, otp: string): Promise<{ success: boolean; message: string; }> => {
    const { user: newUser, message } = await verifyOtpAndCreateUser(email, otp);
    if (newUser) {
        setUser(newUser);
        localStorage.setItem('ihflearn_user_id', newUser.id);
        return { success: true, message };
    }
    return { success: false, message };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ihflearn_user_id');
  };

  const refreshUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === UserRole.ADMIN,
    loading,
    login,
    logout,
    startRegistration,
    completeRegistration,
    adminLogin,
    refreshUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};