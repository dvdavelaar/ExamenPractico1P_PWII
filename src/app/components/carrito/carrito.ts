import { Component, computed, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CarritoService, CartItem } from '../../services/carrito';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrito.html',
  styleUrls: ['./carrito.css'],
})
export class CarritoComponent {
  items: Signal<CartItem[]>;
  total = computed(() => this.carritoService.total());

  constructor(
    private carritoService: CarritoService,
    private router: Router
  ) {
    this.items = this.carritoService.items;
  }

  aumentar(id: number) {
    this.carritoService.aumentar(id);
  }

  reducir(id: number) {
    this.carritoService.reducir(id);
  }

  quitar(id: number) {
    this.carritoService.quitar(id);
  }

  vaciar() {
    this.carritoService.vaciar();
  }

  exportarXML() {
    this.carritoService.exportarXML();
  }

  volverAlCatalogo() {
    this.router.navigate(['/']);
  }
}