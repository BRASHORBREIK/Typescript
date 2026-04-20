import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Horario } from '../../models/horario';
import { HorarioService } from '../../services/horario-service';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { CommonModule } from '@angular/common';
import { HorarioCrear } from '../horario-crear/horario-crear';
import { HorarioEditar } from '../horario-editar/horario-editar';
import Swal from 'sweetalert2';

interface State {
  loading: boolean;
  data: Horario[];
  error: string | null;
}

@Component({
  selector: 'app-horarios-component',
  standalone: true,
  imports: [CommonModule, HorarioCrear, HorarioEditar],
  templateUrl: './horarios-component.html',
  styleUrl: './horarios-component.css',
})
export class HorariosComponent {

  private service = inject(HorarioService);
  private cdr = inject(ChangeDetectorRef);

  modalCrear = false;
  modalEditar = false;

  seleccionado: Horario | null = null;

  estado$: Observable<State>;

  constructor() {
    this.estado$ = this.cargar();
  }

  cargar(): Observable<State> {
    return this.service.obtenerHorarios().pipe(
      map(data => ({ loading: false, data, error: null })),
      startWith({ loading: true, data: [], error: null }),
      catchError(() => of({ loading: false, data: [], error: 'Error' }))
    );
  }

  recargar() {
    this.estado$ = this.cargar();
    this.cdr.markForCheck();
  }

  eliminar(h: Horario) {
    if (!h.id) return;

    this.service.eliminarHorario(h.id).subscribe(() => {
      this.recargar();
      Swal.fire('Eliminado', '', 'success');
    });
  }
}