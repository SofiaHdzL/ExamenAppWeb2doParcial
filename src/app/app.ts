import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Estudiante } from './models/estudiante.model';

@Component({
  selector: 'app-root',
  standalone: true,
  // Aquí metí el CommonModule para el *ngFor y el FormsModule para que el [(ngModel)] no me diera error
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // 1. Esta es mi "base de datos" en memoria. Puse un par de ejemplos para que la tabla no abra vacía.
  listaEstudiantes: Estudiante[] = [
    { id: 1, nombre: 'Sofi', carrera: 'Ing. Software', promedio: 10 },
    { id: 2, nombre: 'Anakin', carrera: 'Entrenamiento Jedi', promedio: 9.5 }
  ];

  // 2. Este objeto lo uso para limpiar y llenar el formulario cada que guardo o edito.
  estudianteActual: Estudiante = { id: 0, nombre: '', carrera: '', promedio: 0 };

  // 3. Esta bandera es clave: me dice si el botón de guardar debe crear uno nuevo o actualizar uno viejo.
  editando: boolean = false;

  // --- MÉTODOS DEL CRUD ---

  // Este método hace la doble función de Guardar (Create) y Actualizar (Update)
  guardarEstudiante() {
    // Validación súper rápida: si no hay nombre o carrera, mando un alert y me detengo.
    if (this.estudianteActual.nombre.trim() === '' || this.estudianteActual.carrera.trim() === '') {
      alert("Por favor, llena los campos obligatorios.");
      return;
    }

    if (this.editando) {
      // Si estoy editando, busco la posición del estudiante por su ID
      const index = this.listaEstudiantes.findIndex(e => e.id === this.estudianteActual.id);
      if (index !== -1) {
        // Uso el spread operator (...) para copiar los datos y que no se pierda la referencia
        this.listaEstudiantes[index] = { ...this.estudianteActual };
      }
      this.editando = false;
    } else {
      // Si es uno nuevo, le genero un ID único usando la fecha actual en milisegundos
      this.estudianteActual.id = Date.now();
      this.listaEstudiantes.push({ ...this.estudianteActual });
    }

    // Siempre reseteo el formulario después de una acción
    this.limpiarFormulario();
  }

  // Para eliminar, uso un filter para crear una lista que no tenga el ID que queremos borrar
  eliminarEstudiante(id: number) {
    if (confirm('¿Estás segura de que quieres eliminar este registro?')) {
      this.listaEstudiantes = this.listaEstudiantes.filter(e => e.id !== id);
    }
  }

  // Cuando le pican a "Editar", paso los datos de esa fila al formulario
  prepararEdicion(est: Estudiante) {
    // Hago una copia rápida con {...est} para que no se cambie la tabla "en vivo" mientras escribo
    this.estudianteActual = { ...est };
    this.editando = true;
  }

  // Solo resetea el objeto a su estado inicial y quita el modo edición
  limpiarFormulario() {
    this.estudianteActual = { id: 0, nombre: '', carrera: '', promedio: 0 };
    this.editando = false;
  }
}