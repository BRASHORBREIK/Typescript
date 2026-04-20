import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { CitaService } from '../../services/cita-service';
import { Cita } from '../../models/cita';
import { Observable, map, startWith, catchError, of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { CitaCrear } from '../cita-crear/cita-crear';

interface State {
  loading: boolean;
  data: Cita[];
  error: string | null;
}

@Component({
  selector: 'app-citas-component',
  standalone: true,
  imports: [CommonModule, CitaCrear],
  templateUrl: './citas-component.html',
  styleUrl: './citas-component.css',
})
export class CitasComponent {

  private service = inject(CitaService);
  private cdr = inject(ChangeDetectorRef);

  modal = false;

  estado$: Observable<State>;

  constructor() {
    this.estado$ = this.cargar();
  }

  cargar(): Observable<State> {
    return this.service.obtenerMisCitas().pipe(
      map(data => ({ loading: false, data, error: null })),
      startWith({ loading: true, data: [], error: null }),
      catchError(() => of({ loading: false, data: [], error: 'Error' }))
    );
  }

  recargar() {
    this.estado$ = this.cargar();
    this.cdr.markForCheck();
  }
}