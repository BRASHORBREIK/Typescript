import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SesionService } from '../../services/sesion-service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private sesionService = inject(SesionService);
  private router = inject(Router);

  correo = '';
  contrasena = '';

  login(): void {
    if (!this.correo || !this.contrasena) {
      Swal.fire('Campos obligatorios', '', 'warning');
      return;
    }

    this.sesionService.login(this.correo, this.contrasena).subscribe({
      next: () => {
        Swal.fire('Bienvenido', '', 'success');
        this.router.navigate(['/']);
      },
      error: () => {
        Swal.fire('Error', 'Credenciales incorrectas', 'error');
      }
    });
  }
}