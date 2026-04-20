import { Profesional } from "./profesional";

export interface Horario {
  id: number;
  fecha: string;
  hora: string;
  disponible: boolean;
  profesional: Profesional;
}