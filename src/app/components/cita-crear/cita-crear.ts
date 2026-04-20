import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServicioService } from '../../services/servicio-service';
import { ProfesionalService } from '../../services/profesional-service';
import { HorarioService } from '../../services/horario-service';
import { CitaService } from '../../services/cita-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-cita-crear',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cita-crear.html',
  styleUrl: './cita-crear.css',
})
export class CitaCrear implements OnInit {

  private servicioService = inject(ServicioService);
  private profesionalService = inject(ProfesionalService);
  private horarioService = inject(HorarioService);
  private citaService = inject(CitaService);

  @Output() citaCreada = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  servicios: any[] = [];
  profesionales: any[] = [];
  horarios: any[] = [];

  form = {
    servicioId: 0,
    profesionalId: 0,
    horarioId: 0,
    observacion: ''
  };

  ngOnInit(): void {
    this.servicioService.obtenerServicios().subscribe(data => {
      this.servicios = data;
    });
  }

  cargarProfesionales() {
    this.profesionalService.obtenerProfesionales().subscribe(data => {
      this.profesionales = data;
    });
  }

  cargarHorarios() {
    this.horarioService.obtenerPorProfesional(this.form.profesionalId)
      .subscribe(data => {
        this.horarios = data.filter(h => h.disponible);
      });
  }

  guardar() {
    if (!this.form.servicioId || !this.form.profesionalId || !this.form.horarioId) {
      Swal.fire('Completa todos los campos', '', 'warning');
      return;
    }

    const payload = {
      observacion: this.form.observacion,
      servicio: { id: this.form.servicioId },
      profesional: { id: this.form.profesionalId },
      horario: { id: this.form.horarioId }
    };

    this.citaService.crearCita(payload).subscribe({
      next: () => {
        Swal.fire('Cita creada', '', 'success');
        this.citaCreada.emit();
      },
      error: () => Swal.fire('Error al crear cita', '', 'error')
    });
  }

  cerrar() {
    this.cancelar.emit();
  }
}