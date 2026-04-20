import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServicioService } from '../../services/servicio-service';
import Swal from 'sweetalert2';
import { Servicio } from '../../models/servicio';

@Component({
  selector: 'app-servicio-crear',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './servicio-crear.html',
  styleUrl: './servicio-crear.css',
})
export class ServicioCrear {

  private servicioService = inject(ServicioService);

  @Output() servicioCreado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  servicioNuevo: Servicio = {
    nombre: '',
    descripcion: '',
    duracion: 0,
    precio: 0
  };

  guardarServicio(): void {
    const nombre = this.servicioNuevo.nombre.trim();
    const descripcion = this.servicioNuevo.descripcion.trim();
    const duracion = this.servicioNuevo.duracion;
    const precio = this.servicioNuevo.precio;

    if (!nombre || !descripcion || duracion <= 0 || precio <= 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos obligatorios',
        text: 'Todos los campos son obligatorios'
      });
      return;
    }

    const servicioParaGuardar: Servicio = {
      nombre,
      descripcion,
      duracion,
      precio
    };

    this.servicioService.crearServicio(servicioParaGuardar).subscribe({
      next: () => {
        this.servicioNuevo = {
          nombre: '',
          descripcion: '',
          duracion: 0,
          precio: 0
        };

        Swal.fire('Servicio creado', '', 'success');
        this.servicioCreado.emit();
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