import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Profesional } from '../models/profesional';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProfesionalService {

  private apiUrl = 'http://localhost:8080/apis/profesionales';

  constructor(private http: HttpClient) {}

  obtenerProfesionales(): Observable<Profesional[]> {
    return this.http.get<Profesional[]>(this.apiUrl);
  }

  crearProfesional(profesional: Profesional): Observable<Profesional> {
    return this.http.post<Profesional>(this.apiUrl, profesional);
  }

  editarProfesional(id: number, profesional: Profesional): Observable<Profesional> {
    return this.http.put<Profesional>(`${this.apiUrl}/${id}`, profesional);
  }

  eliminarProfesional(id: number): Observable<Profesional> {
    return this.http.delete<Profesional>(`${this.apiUrl}/${id}`);
  }
}