import { User } from '../types/auth';

// Base de datos simulada de usuarios
export const usersDatabase: User[] = [
  {
    id: 'admin-001',
    username: 'admin',
    password: 'admin123',
    name: 'Carlos Administrador',
    role: 'administrador',
    email: 'admin@mariscospuerto.com',
    phone: '300-123-4567',
    isActive: true
  },
  {
    id: 'waiter-001',
    username: 'mesero1',
    password: 'mesero123',
    name: 'Juan Pérez',
    role: 'mesero',
    email: 'juan@mariscospuerto.com',
    phone: '300-234-5678',
    isActive: true
  },
  {
    id: 'waiter-002',
    username: 'mesero2',
    password: 'mesero123',
    name: 'María García',
    role: 'mesero',
    email: 'maria@mariscospuerto.com',
    phone: '300-345-6789',
    isActive: true
  },
  {
    id: 'cook-001',
    username: 'cocinero1',
    password: 'cocina123',
    name: 'Pedro Martínez',
    role: 'cocinero',
    email: 'pedro@mariscospuerto.com',
    phone: '300-456-7890',
    isActive: true
  },
  {
    id: 'cook-002',
    username: 'cocinero2',
    password: 'cocina123',
    name: 'Ana López',
    role: 'cocinero',
    email: 'ana@mariscospuerto.com',
    phone: '300-567-8901',
    isActive: true
  },
  {
    id: 'cashier-001',
    username: 'cajero1',
    password: 'caja123',
    name: 'Laura Rodríguez',
    role: 'cajero',
    email: 'laura@mariscospuerto.com',
    phone: '300-678-9012',
    isActive: true
  },
  {
    id: 'cashier-002',
    username: 'cajero2',
    password: 'caja123',
    name: 'David Gómez',
    role: 'cajero',
    email: 'david@mariscospuerto.com',
    phone: '300-789-0123',
    isActive: true
  }
];
