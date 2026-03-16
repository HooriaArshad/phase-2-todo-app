'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: number;
  email: string;
  created_at: string;
  updated_at: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<{ user: User; token: string }>;
  register: (email: string, password: string) => Promise<{ user: User; token: string }>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Custom Auth Provider Component
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on initial load
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
          setToken(storedToken);
        } catch (error) {
          console.error('Error parsing stored user:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      } else {
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    if (!response.ok) {
      // Check if the response is JSON before trying to parse it
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Login failed');
      } else {
        // If it's not JSON, try to get text or throw a generic error
        const errorText = await response.text().catch(() => 'Login failed');
        throw new Error(errorText || 'Login failed');
      }
    }

    const data = await response.json();
    const { user: userData, token: authToken } = data;

    // Store the token and user in localStorage
    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(userData));

    setUser(userData);
    setToken(authToken);

    return { user: userData, token: authToken };
  };

  const register = async (email: string, password: string) => {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    if (!response.ok) {
      // Check if the response is JSON before trying to parse it
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Registration failed');
      } else {
        // If it's not JSON, try to get text or throw a generic error
        const errorText = await response.text().catch(() => 'Registration failed');
        throw new Error(errorText || 'Registration failed');
      }
    }

    const data = await response.json();
    const { user: userData, token: authToken } = data;

    // Store the token and user in localStorage
    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(userData));

    setUser(userData);
    setToken(authToken);

    return { user: userData, token: authToken };
  };

  const logout = () => {
    // Remove token and user from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    setUser(null);
    setToken(null);
  };

  const authValue: AuthContextType = {
    user,
    token,
    login,
    register,
    logout,
    isAuthenticated: !!token,
    loading,
  };

  return React.createElement(AuthContext.Provider, { value: authValue }, children);
};

// Custom hook to use the auth context
// Custom hook to manage profile picture
export const useProfilePicture = () => {
  const [profilePicture, setProfilePicture] = useState<string | null>(null);

  useEffect(() => {
    // Load profile picture from localStorage when component mounts
    if (typeof window !== 'undefined') {
      const savedPicture = localStorage.getItem('profilePicture');
      if (savedPicture) {
        setProfilePicture(savedPicture);
      }
    }
  }, []);

  const updateProfilePicture = (imageData: string | null) => {
    if (typeof window !== 'undefined') {
      if (imageData) {
        localStorage.setItem('profilePicture', imageData);
        setProfilePicture(imageData);
      } else {
        localStorage.removeItem('profilePicture');
        setProfilePicture(null);
      }
    }
  };

  return { profilePicture, updateProfilePicture };
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};