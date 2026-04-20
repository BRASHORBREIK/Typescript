import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Profesional } from '../../models/profesional';
import { ProfesionalService } from '../../services/profesional-service';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ProfesionalCrear } from '../profesional-crear/profesional-crear';
import { ProfesionalEditar } from '../profesional-editar/profesional-editar';
import Swal from 'sweetalert2';

interface ProfesionalState {
  loading: boolean;
  data: Profesional[];
  error: string | null;
}

@Component({
  selector: 'app-profesionales-component',
  standalone: true,
  imports: [CommonModule, ProfesionalCrear, ProfesionalEditar],
  templateUrl: './profesionales-component.html',
  styleUrl: './profesionales-component.css',
})
export class ProfesionalesComponent {

  private profesionalService = inject(ProfesionalService);
  private cdr = inject(ChangeDetectorRef);

  modalCrearAbierto = false;
  modalEditarAbierto = false;

  profesionalSeleccionado: Profesional | null = null;

  estado$: Observable<ProfesionalState>;

  constructor() {
    this.estado$ = this.cargar();
  }

  cargar(): Observable<ProfesionalState> {
    return this.profesionalService.obtenerProfesionales().pipe(
      map(data => ({ loading: false, data, error: null })),
      startWith({ loading: true, data: [], error: null }),
      catchError(() => of({ loading: false, data: [], error: 'Error' }))
    );
  }

  abrirModalCrear() { this.modalCrearAbierto = true; }
  cerrarModalCrear() { this.modalCrearAbierto = false; }

  abrirModalEditar(p: Profesional) {
    this.profesionalSeleccionado = p;
    this.modalEditarAbierto = true;
  }

  cerrarModalEditar() {
    this.modalEditarAbierto = false;
    this.profesionalSeleccionado = null;
  }

  recargar() {
    this.estado$ = this.cargar();
    this.cdr.markForCheck();
  }

  eliminar(p: Profesional) {
    if (!p.id) return;

    this.profesionalService.eliminarProfesional(p.id).subscribe(() => {
      this.recargar();
      Swal.fire('Eliminado', '', 'success');
    });
  }
}