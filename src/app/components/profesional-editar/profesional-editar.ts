import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProfesionalService } from '../../services/profesional-service';
import Swal from 'sweetalert2';
import { Profesional } from '../../models/profesional';

@Component({
  selector: 'app-profesional-editar',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './profesional-editar.html',
  styleUrl: './profesional-editar.css',
})
export class ProfesionalEditar implements OnChanges {

  private profesionalService = inject(ProfesionalService);

  @Input() profesional: Profesional | null = null;

  @Output() profesionalEditado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  profesionalEditando: Profesional = {
    nombre: '',
    especialidad: '',
    correo: '',
    telefono: '',
    activo: true
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['profesional'] && this.profesional) {
      this.profesionalEditando = {
        id: this.profesional.id,
        nombre: this.profesional.nombre,
        especialidad: this.profesional.especialidad,
        correo: this.profesional.correo,
        telefono: this.profesional.telefono,
        activo: this.profesional.activo
      };
    }
  }

  guardarCambios(): void {
    const id = this.profesionalEditando.id;
    const nombre = this.profesionalEditando.nombre.trim();
    const especialidad = this.profesionalEditando.especialidad.trim();
    const correo = this.profesionalEditando.correo.trim();
    const telefono = this.profesionalEditando.telefono.trim();

    if (!id) {
      Swal.fire('Error', 'No se encontró el id', 'error');
      return;
    }

    if (!nombre || !especialidad || !correo || !telefono) {
      Swal.fire('Campos obligatorios', '', 'warning');
      return;
    }

    const profesionalActualizado: Profesional = {
      nombre,
      especialidad,
      correo,
      telefono,
      activo: this.profesionalEditando.activo
    };

    this.profesionalService.editarProfesional(id, profesionalActualizado).subscribe({
      next: () => {
        Swal.fire('Profesional actualizado', '', 'success');
        this.profesionalEditado.emit();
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