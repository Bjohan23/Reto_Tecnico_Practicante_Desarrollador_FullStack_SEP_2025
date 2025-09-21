import { apiService } from '../../../shared/services/api';
import { LoginRequest, AuthResponse } from '../types';

export class AuthService {
  static async login(credentials: LoginRequest): Promise<AuthResponse> {
    return apiService.loginRequest<AuthResponse>('/auth/login', credentials);
  }

  static async register(credentials: LoginRequest): Promise<AuthResponse> {
    return apiService.loginRequest<AuthResponse>('/auth/register', credentials);
  }

  static logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  }

  static getToken(): string | null {
    return localStorage.getItem('token');
  }

  static getUsername(): string | null {
    return localStorage.getItem('username');
  }

  static isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token;
  }

  static saveAuthData(authResponse: AuthResponse): void {
    if (authResponse.token && authResponse.username) {
      localStorage.setItem('token', authResponse.token);
      localStorage.setItem('username', authResponse.username);
    }
  }
}