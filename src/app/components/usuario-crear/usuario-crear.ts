import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario-service';
import Swal from 'sweetalert2';
import { Usuario, Rol } from '../../models/usuario';

@Component({
  selector: 'app-usuario-crear',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './usuario-crear.html',
  styleUrl: './usuario-crear.css',
})
export class UsuarioCrear {

  private usuarioService = inject(UsuarioService);

  @Output() usuarioCreado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  usuarioNuevo: Usuario = {
    nombre: '',
    correo: '',
    contrasena: '',
    rol: undefined
  };

  guardarUsuario(): void {
    const nombre = this.usuarioNuevo.nombre.trim();
    const correo = this.usuarioNuevo.correo.trim();
    const contrasena = this.usuarioNuevo.contrasena.trim();
    const rol = this.usuarioNuevo.rol;

    if (!nombre || !correo || !contrasena || !rol) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos obligatorios',
        text: 'Todos los campos son obligatorios'
      });
      return;
    }

    const usuarioParaGuardar: Usuario = {
      nombre,
      correo,
      contrasena,
      rol
    };

    this.usuarioService.crearUsuario(usuarioParaGuardar).subscribe({
      next: () => {
        this.usuarioNuevo = {
          nombre: '',
          correo: '',
          contrasena: '',
          rol: undefined
        };

        Swal.fire('Usuario creado', '', 'success');
        this.usuarioCreado.emit();
      },
      error: () => {
        Swal.fire('Error', 'No se pudo crear', 'error');
      }
    });
  }

  cerrar(): void {
    this.cancelar.emit();
  }
}