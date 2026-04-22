import api from './api';
import { AuthResponse, User } from './types';

export async function loginApi(email: string, password: string): Promise<AuthResponse> {
  const response = await api.post<any>('/auth/login', { email, password });
  // Handle wrapped response format from backend { success: true, data: AuthResponse }
  return response.data?.success ? response.data.data : response.data;
}

export async function signupApi(data: {
  email: string;
  password: string;
  websiteUrl: string;
  firstName?: string;
  lastName?: string;
  companyName?: string;
}): Promise<AuthResponse> {
  const response = await api.post<any>('/auth/signup', data);
  // Handle wrapped response format from backend { success: true, data: AuthResponse }
  return response.data?.success ? response.data.data : response.data;
}

export async function getProfileApi(): Promise<User> {
  const response = await api.get<any>('/auth/profile');
  // Handle wrapped response format from backend { success: true, data: User }
  return response.data?.success ? response.data.data : response.data;
}
