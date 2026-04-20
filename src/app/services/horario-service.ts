import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Horario } from '../models/horario';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HorarioService {

  private apiUrl = 'http://localhost:8080/apis/horarios';

  constructor(private http: HttpClient) {}

  obtenerHorarios(): Observable<Horario[]> {
    return this.http.get<Horario[]>(this.apiUrl);
  }

  obtenerPorProfesional(id: number): Observable<Horario[]> {
    return this.http.get<Horario[]>(`${this.apiUrl}/profesional/${id}`);
  }

  crearHorario(horario: any): Observable<Horario> {
    return this.http.post<Horario>(this.apiUrl, horario);
  }

  editarHorario(id: number, horario: any): Observable<Horario> {
    return this.http.put<Horario>(`${this.apiUrl}/${id}`, horario);
  }

  eliminarHorario(id: number): Observable<Horario> {
    return this.http.delete<Horario>(`${this.apiUrl}/${id}`);
  }
}