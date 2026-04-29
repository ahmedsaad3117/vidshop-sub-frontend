'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getProfileApi, loginApi, signupApi } from '@/lib/auth';
import type { User } from '@/lib/types';

type SignupPayload = {
  email: string;
  password: string;
  websiteUrl: string;
  firstName?: string;
  lastName?: string;
  companyName?: string;
};

type AuthContextValue = {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: SignupPayload) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function bootstrapAuth() {
      const token = localStorage.getItem('vidshop_token');
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const profile = await getProfileApi();
        setUser(profile);
        localStorage.setItem('vidshop_user', JSON.stringify(profile));
      } catch {
        localStorage.removeItem('vidshop_token');
        localStorage.removeItem('vidshop_user');
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }

    bootstrapAuth();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const data = await loginApi(email, password);
    localStorage.setItem('vidshop_token', data.accessToken);
    localStorage.setItem('vidshop_user', JSON.stringify(data.user));
    setUser(data.user);
  }, []);

  const signup = useCallback(async (payload: SignupPayload) => {
    const data = await signupApi(payload);
    localStorage.setItem('vidshop_token', data.accessToken);
    localStorage.setItem('vidshop_user', JSON.stringify(data.user));
    setUser(data.user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('vidshop_token');
    localStorage.removeItem('vidshop_user');
    setUser(null);
    router.push('/');
  }, [router]);

  const refreshUser = useCallback(async () => {
    try {
      const profile = await getProfileApi();
      setUser(profile);
      localStorage.setItem('vidshop_user', JSON.stringify(profile));
    } catch (error) {
      console.error('Failed to refresh user:', error);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      login,
      signup,
      logout,
      refreshUser,
    }),
    [user, isLoading, login, signup, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
