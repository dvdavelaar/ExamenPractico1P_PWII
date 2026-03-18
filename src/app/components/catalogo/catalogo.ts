import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../models/producto';
import { ProductsService } from '../../services/productos';
import { CarritoService } from '../../services/carrito';
import { ProductCardComponent } from '../product-card/product-card';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './catalogo.html',
  styleUrls: ['./catalogo.css'],
})
export class CatalogoComponent {
  products = signal<Product[]>([]);
  inStockCount = computed(() => this.products().filter(p => p.inStock).length);
  carritoCount = computed(() => this.carritoService.productos().length);

  constructor(
    private productsService: ProductsService,
    private carritoService: CarritoService,
    private router: Router
  ) {
    this.productsService.getAll().subscribe({
      next: (data) => this.products.set(data),
      error: (err) => console.error('Error cargando XML:', err),
    });
  }

  agregar(producto: Product) {
    this.carritoService.agregar(producto);
  }

  irAlCarrito() {
    this.router.navigate(['/carrito']);
  }
}