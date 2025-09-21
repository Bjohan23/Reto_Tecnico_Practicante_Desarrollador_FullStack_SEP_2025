export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string | null;
  username: string | null;
  message: string;
}

export interface User {
  username: string;
  token: string;
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
}