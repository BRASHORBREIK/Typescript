export interface Sesion {
  id: number;
  nombre: string;
  correo: string;
  rol: 'ADMIN' | 'CLIENTE';
}