import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Usuario } from '../../models/usuario';
import { UsuarioService } from '../../services/usuario-service';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { CommonModule } from '@angular/common';
import { UsuarioCrear } from '../usuario-crear/usuario-crear';
import { UsuarioEditar } from '../usuario-editar/usuario-editar';
import Swal from 'sweetalert2';

interface UsuarioState {
  loading: boolean;
  data: Usuario[];
  error: string | null;
}

@Component({
  selector: 'app-usuarios-component',
  standalone: true,
  imports: [CommonModule, UsuarioCrear, UsuarioEditar],
  templateUrl: './usuarios-component.html',
  styleUrl: './usuarios-component.css',
})
export class UsuariosComponent {

  private usuarioService = inject(UsuarioService);
  private cdr = inject(ChangeDetectorRef);

  modalCrearAbierto = false;
  modalEditarAbierto = false;

  usuarioSeleccionado: Usuario | null = null;

  estado$: Observable<UsuarioState>;

  constructor() {
    this.estado$ = this.cargarUsuarios();
  }

  cargarUsuarios(): Observable<UsuarioState> {
    return this.usuarioService.obtenerUsuarios().pipe(
      map((usuarios) => ({
        loading: false,
        data: usuarios,
        error: null
      })),
      startWith({
        loading: true,
        data: [],
        error: null
      }),
      catchError(() =>
        of({
          loading: false,
          data: [],
          error: 'Error al cargar usuarios'
        })
      )
    );
  }

  abrirModalCrear(): void {
    this.modalCrearAbierto = true;
  }

  cerrarModalCrear(): void {
    this.modalCrearAbierto = false;
  }

  onUsuarioCreado(): void {
    this.cerrarModalCrear();
    this.recargarLista();
  }

  // EDITAR
  abrirModalEditar(usuario: Usuario): void {
    this.usuarioSeleccionado = usuario;
    this.modalEditarAbierto = true;
  }

  cerrarModalEditar(): void {
    this.modalEditarAbierto = false;
    this.usuarioSeleccionado = null;
  }

  onUsuarioEditado(): void {
    this.cerrarModalEditar();
    this.recargarLista();
  }

  // REFRESCAR
  recargarLista(): void {
    this.estado$ = this.cargarUsuarios();
    this.cdr.markForCheck();
  }

  // ELIMINAR
  eliminarUsuario(usuario: Usuario): void {
    if (!usuario.id) {
      Swal.fire('Error', 'No hay id', 'error');
      return;
    }

    Swal.fire({
      title: '¿Eliminar?',
      text: usuario.nombre,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí'
    }).then(r => {
      if (r.isConfirmed) {
        this.usuarioService.eliminarUsuario(usuario.id!).subscribe({
          next: () => {
            this.recargarLista();
            Swal.fire('Eliminado', '', 'success');
          }
        });
      }
    });
  }
}