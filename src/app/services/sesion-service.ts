import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root'
})
export class SesionService {

  private apiUrl = 'http://localhost:8080/api/sesion';

  private usuarioActual: Usuario | null = null;

  constructor(private http: HttpClient) {}

  login(correo: string, contrasena: string): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.apiUrl}/login`, { correo, contrasena })
      .pipe(tap(user => this.usuarioActual = user));
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/logout`, {})
      .pipe(tap(() => this.usuarioActual = null));
  }

  me(): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiUrl}/me`)
      .pipe(tap(user => this.usuarioActual = user));
  }

  getUsuario(): Usuario | null {
    return this.usuarioActual;
  }

  esAdmin(): boolean {
    return this.usuarioActual?.rol === 'ADMIN';
  }
}