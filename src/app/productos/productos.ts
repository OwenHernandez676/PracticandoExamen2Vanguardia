import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../producto';

@Component({
  selector: 'app-productos',
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  productos: Producto[] = [];

  // Campos del formulario (Two-Way Binding con ngModel)
  nombre = '';
  precio = 0;
  cantidad = 0;

  // Controla si estamos editando un producto existente
  idEnEdicion: number | null = null;
  private siguienteId = 1;

  guardar(): void {
    if (this.idEnEdicion === null) {
      // Nuevo producto
      this.productos.push({
        id: this.siguienteId++,
        nombre: this.nombre,
        precio: this.precio,
        cantidad: this.cantidad,
      });
    } else {
      // Actualizar producto existente
      const producto = this.productos.find((p) => p.id === this.idEnEdicion);
      if (producto) {
        producto.nombre = this.nombre;
        producto.precio = this.precio;
        producto.cantidad = this.cantidad;
      }
    }
    this.limpiarFormulario();
  }

  editar(producto: Producto): void {
    this.idEnEdicion = producto.id;
    this.nombre = producto.nombre;
    this.precio = producto.precio;
    this.cantidad = producto.cantidad;
  }

  eliminar(producto: Producto): void {
    this.productos = this.productos.filter((p) => p.id !== producto.id);
  }

  limpiarFormulario(): void {
    this.nombre = '';
    this.precio = 0;
    this.cantidad = 0;
    this.idEnEdicion = null;
  }

  get totalInventario(): number {
    return this.productos.reduce((total, p) => total + p.precio * p.cantidad, 0);
  }
}
