import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

class ApiService {
  private api: any;

  constructor() {
    this.api = axios.create({
      baseURL: BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor - agregar token automáticamente
    this.api.interceptors.request.use(
      (config: any) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error: any) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor - manejar errores globalmente
    this.api.interceptors.response.use(
      (response: any) => {
        return response;
      },
      (error: any) => {
        if (error.response?.status === 401) {
          // Token expirado o inválido
          localStorage.removeItem('token');
          localStorage.removeItem('username');
          // Redirigir al login (se manejará en el context)
          window.dispatchEvent(new CustomEvent('auth:logout'));
        }

        return Promise.reject(error);
      }
    );
  }

  // Métodos públicos para hacer requests
  public get<T>(url: string, params?: any): Promise<T> {
    return this.api.get(url, { params }).then((response: any) => response.data);
  }

  public post<T>(url: string, data?: any): Promise<T> {
    return this.api.post(url, data).then((response: any) => response.data);
  }

  public put<T>(url: string, data?: any): Promise<T> {
    return this.api.put(url, data).then((response: any) => response.data);
  }

  public delete<T>(url: string): Promise<T> {
    return this.api.delete(url).then((response: any) => response.data);
  }

  // Método especial para login (sin token)
  public async loginRequest<T>(url: string, data: any): Promise<T> {
    const response = await axios.post(`${BASE_URL}${url}`, data, {
      headers: { 'Content-Type': 'application/json' }
    });
    return response.data as T;
  }
}

export const apiService = new ApiService();