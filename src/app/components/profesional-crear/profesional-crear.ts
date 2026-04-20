import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProfesionalService } from '../../services/profesional-service';
import Swal from 'sweetalert2';
import { Profesional } from '../../models/profesional';

@Component({
  selector: 'app-profesional-crear',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './profesional-crear.html',
  styleUrl: './profesional-crear.css',
})
export class ProfesionalCrear {

  private profesionalService = inject(ProfesionalService);

  @Output() profesionalCreado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  profesionalNuevo: Profesional = {
    nombre: '',
    especialidad: '',
    correo: '',
    telefono: '',
    activo: true
  };

  guardarProfesional(): void {
    const nombre = this.profesionalNuevo.nombre.trim();
    const especialidad = this.profesionalNuevo.especialidad.trim();
    const correo = this.profesionalNuevo.correo.trim();
    const telefono = this.profesionalNuevo.telefono.trim();

    if (!nombre || !especialidad || !correo || !telefono) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos obligatorios',
        text: 'Todos los campos son obligatorios'
      });
      return;
    }

    const profesionalParaGuardar: Profesional = {
      nombre,
      especialidad,
      correo,
      telefono,
      activo: this.profesionalNuevo.activo
    };

    this.profesionalService.crearProfesional(profesionalParaGuardar).subscribe({
      next: () => {
        this.profesionalNuevo = {
          nombre: '',
          especialidad: '',
          correo: '',
          telefono: '',
          activo: true
        };

        Swal.fire('Profesional creado', '', 'success');
        this.profesionalCreado.emit();
      },
      error: () => {
        Swal.fire('Error', 'No se pudo crear', 'error');
      }
    });
  }

  cerrar(): void {
    this.cancelar.emit();
  }
}