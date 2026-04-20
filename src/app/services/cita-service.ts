import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Cita } from '../models/cita';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CitaService {

  private apiUrl = 'http://localhost:8080/apis/citas';

  constructor(private http: HttpClient) {}

  obtenerCitas(): Observable<Cita[]> {
    return this.http.get<Cita[]>(this.apiUrl);
  }

  obtenerMisCitas(): Observable<Cita[]> {
    return this.http.get<Cita[]>(`${this.apiUrl}/mis-citas`);
  }

  crearCita(cita: any): Observable<Cita> {
    return this.http.post<Cita>(this.apiUrl, cita);
  }
}