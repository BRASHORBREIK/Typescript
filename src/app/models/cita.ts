import { Usuario } from './usuario';
import { Profesional } from './profesional';
import { Servicio } from './servicio';
import { Horario } from './horario';

export interface Cita {
  id: number;
  fecha: string;
  hora: string;
  observacion: string;
  usuario: Usuario;
  profesional: Profesional;
  servicio: Servicio;
  horario: Horario;
}