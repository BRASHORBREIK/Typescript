import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HorarioService } from '../../services/horario-service';
import Swal from 'sweetalert2';
import { Horario } from '../../models/horario';

@Component({
  selector: 'app-horario-editar',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './horario-editar.html',
  styleUrl: './horario-editar.css',
})
export class HorarioEditar implements OnChanges {

  private service = inject(HorarioService);

  @Input() horario: Horario | null = null;

  @Output() horarioEditado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  form: any = {
    fecha: '',
    hora: '',
    disponible: true
  };

  ngOnChanges(): void {
    if (this.horario) {
      this.form = {
        fecha: this.horario.fecha,
        hora: this.horario.hora,
        disponible: this.horario.disponible
      };
    }
  }

  guardar() {
    if (!this.horario) return;

    const payload = {
      ...this.form,
      profesional: { id: this.horario.profesional.id }
    };

    this.service.editarHorario(this.horario.id, payload).subscribe(() => {
      Swal.fire('Actualizado', '', 'success');
      this.horarioEditado.emit();
    });
  }

  cerrar() {
    this.cancelar.emit();
  }
}