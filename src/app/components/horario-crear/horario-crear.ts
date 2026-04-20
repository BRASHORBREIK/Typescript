import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HorarioService } from '../../services/horario-service';
import { ProfesionalService } from '../../services/profesional-service';
import Swal from 'sweetalert2';
import { Profesional } from '../../models/profesional';

@Component({
  selector: 'app-horario-crear',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './horario-crear.html',
  styleUrl: './horario-crear.css',
})
export class HorarioCrear implements OnInit {

  private horarioService = inject(HorarioService);
  private profesionalService = inject(ProfesionalService);

  @Output() horarioCreado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  profesionales: Profesional[] = [];

  form = {
    fecha: '',
    hora: '',
    profesionalId: 0
  };

  ngOnInit(): void {
    this.profesionalService.obtenerProfesionales().subscribe(data => {
      this.profesionales = data;
    });
  }

  guardar(): void {
    if (!this.form.fecha || !this.form.hora || !this.form.profesionalId) {
      Swal.fire('Campos obligatorios', '', 'warning');
      return;
    }

    const payload = {
      fecha: this.form.fecha,
      hora: this.form.hora,
      disponible: true,
      profesional: { id: this.form.profesionalId }
    };

    this.horarioService.crearHorario(payload).subscribe({
      next: () => {
        Swal.fire('Horario creado', '', 'success');
        this.horarioCreado.emit();
      },
      error: () => Swal.fire('Error', '', 'error')
    });
  }

  cerrar() {
    this.cancelar.emit();
  }
}