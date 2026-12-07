import httpClient from './http';
import { clearToken, getToken, setToken } from './tokenStorage';
import type { RegisterRequest } from '../types/registerRequest.interface';
import type { RegisterResponse } from '../types/registerResponse.interface';
import type { LoginRequest } from '../types/loginRequest.interface';
import type { LoginResponse } from '../types/loginResponse.interface';

export const register = async (data: RegisterRequest): Promise<RegisterResponse> => {
  const response = await httpClient.post<RegisterResponse>('/users', data);
  return response.data;
};

export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await httpClient.post<LoginResponse>('/auth/login', data);
  if (response.data?.access_token) setToken(response.data.access_token);
  return response.data;
};

export const logout = async (): Promise<void> => clearToken();

export const isLoggedIn = (): boolean => !!getToken();
