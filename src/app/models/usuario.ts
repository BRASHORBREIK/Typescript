export type Rol = 'ADMIN' | 'CLIENTE';

export interface Usuario {
  id?: number;
  nombre: string;
  correo: string;
  contrasena: string;
  rol?: Rol;
}