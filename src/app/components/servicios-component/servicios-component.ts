import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Servicio } from '../../models/servicio';
import { ServicioService } from '../../services/servicio-service';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ServicioCrear } from '../servicio-crear/servicio-crear';
import { ServicioEditar } from '../servicio-editar/servicio-editar';
import Swal from 'sweetalert2';

interface ServicioState {
  loading: boolean;
  data: Servicio[];
  error: string | null;
}

@Component({
  selector: 'app-servicios-component',
  standalone: true,
  imports: [CommonModule, ServicioCrear, ServicioEditar],
  templateUrl: './servicios-component.html',
})
export class ServiciosComponent {

  private servicioService = inject(ServicioService);
  private cdr = inject(ChangeDetectorRef);

  modalCrearAbierto = false;
  modalEditarAbierto = false;
  servicioSeleccionado: Servicio | null = null;

  estado$: Observable<ServicioState>;

  constructor() {
    this.estado$ = this.cargarServicios();
  }

  cargarServicios(): Observable<ServicioState> {
    return this.servicioService.obtenerServicios().pipe(
      map((servicios) => ({
        loading: false,
        data: servicios,
        error: null
      })),
      startWith({ loading: true, data: [], error: null }),
      catchError(() =>
        of({ loading: false, data: [], error: 'Error al cargar servicios' })
      )
    );
  }

  abrirModalCrear() { this.modalCrearAbierto = true; }
  cerrarModalCrear() { this.modalCrearAbierto = false; }

  onServicioCreado() {
    this.cerrarModalCrear();
    this.recargar();
  }

  recargar() {
    this.estado$ = this.cargarServicios();
    this.cdr.markForCheck();
  }

  abrirModalEditar(s: Servicio) {
    this.servicioSeleccionado = s;
    this.modalEditarAbierto = true;
  }

  cerrarModalEditar() {
    this.modalEditarAbierto = false;
    this.servicioSeleccionado = null;
  }

  onServicioEditado() {
    this.cerrarModalEditar();
    this.recargar();
  }

  eliminar(s: Servicio) {
    if (!s.id) return;

    this.servicioService.eliminarServicio(s.id).subscribe({
      next: () => {
        this.recargar();
        Swal.fire('Eliminado', '', 'success');
      }
    });
  }
}