import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { Product } from '../../models/producto';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css'],
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() add = new EventEmitter<Product>();

  agregado = signal(false);
  private timer: any;

  onAdd() {
    this.add.emit(this.product);

    clearTimeout(this.timer);
    this.agregado.set(true);
    this.timer = setTimeout(() => this.agregado.set(false), 600);
  }
}