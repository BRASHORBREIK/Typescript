import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServicioService } from '../../services/servicio-service';
import Swal from 'sweetalert2';
import { Servicio } from '../../models/servicio';

@Component({
  selector: 'app-servicio-editar',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './servicio-editar.html',
  styleUrl: './servicio-editar.css',
})
export class ServicioEditar implements OnChanges {

  private servicioService = inject(ServicioService);

  @Input() servicio: Servicio | null = null;

  @Output() servicioEditado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  servicioEditando: Servicio = {
    nombre: '',
    descripcion: '',
    duracion: 0,
    precio: 0
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['servicio'] && this.servicio) {
      this.servicioEditando = {
        id: this.servicio.id,
        nombre: this.servicio.nombre,
        descripcion: this.servicio.descripcion,
        duracion: this.servicio.duracion,
        precio: this.servicio.precio
      };
    }
  }

  guardarCambios(): void {
    const id = this.servicioEditando.id;
    const nombre = this.servicioEditando.nombre.trim();
    const descripcion = this.servicioEditando.descripcion.trim();
    const duracion = this.servicioEditando.duracion;
    const precio = this.servicioEditando.precio;

    if (!id) {
      Swal.fire('Error', 'No se encontró el id', 'error');
      return;
    }

    if (!nombre || !descripcion || duracion <= 0 || precio <= 0) {
      Swal.fire('Campos obligatorios', '', 'warning');
      return;
    }

    const servicioActualizado: Servicio = {
      nombre,
      descripcion,
      duracion,
      precio
    };

    this.servicioService.editarServicio(id, servicioActualizado).subscribe({
      next: () => {
        Swal.fire('Servicio actualizado', '', 'success');
        this.servicioEditado.emit();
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