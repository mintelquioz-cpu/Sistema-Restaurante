export type UserRole = 'mesero' | 'cocinero' | 'cajero' | 'administrador';

export interface User {
  id: string;
  username: string;
  password: string;
  name: string;
  role: UserRole;
  email: string;
  active: boolean;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}
