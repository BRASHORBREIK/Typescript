import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario-service';
import Swal from 'sweetalert2';
import { Usuario, Rol } from '../../models/usuario';

@Component({
  selector: 'app-usuario-editar',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './usuario-editar.html',
  styleUrl: './usuario-editar.css',
})
export class UsuarioEditar implements OnChanges {

  private usuarioService = inject(UsuarioService);

  @Input() usuario: Usuario | null = null;

  @Output() usuarioEditado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  usuarioEditando: Usuario = {
    nombre: '',
    correo: '',
    contrasena: '',
    rol: undefined
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['usuario'] && this.usuario) {
      this.usuarioEditando = { ...this.usuario };
    }
  }

  guardarCambios(): void {
    const id = this.usuarioEditando.id;
    const nombre = this.usuarioEditando.nombre.trim();
    const correo = this.usuarioEditando.correo.trim();
    const rol = this.usuarioEditando.rol;

    if (!id) {
      Swal.fire('Error', 'No se encontró el id', 'error');
      return;
    }

    if (!nombre || !correo || !rol) {
      Swal.fire('Campos obligatorios', '', 'warning');
      return;
    }

    const usuarioActualizado: Usuario = {
      nombre,
      correo,
      contrasena: this.usuarioEditando.contrasena,
      rol
    };

    this.usuarioService.editarUsuario(id, usuarioActualizado).subscribe({
      next: () => {
        Swal.fire('Usuario actualizado', '', 'success');
        this.usuarioEditado.emit();
      },
      error: () => {
        Swal.fire('Error', 'No se pudo actualizar', 'error');
      }
    });
  }

  cerrar(): void {
    this.cancelar.emit();
  }
}