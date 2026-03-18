import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/producto';

export interface CartItem {
  producto: Product;
  cantidad: number;
}

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private itemsSignal = signal<CartItem[]>([]);

  // Exponer como readonly
  items = this.itemsSignal.asReadonly();

  // Mantén compatibilidad: lista plana de productos (para quien la use)
  productos = computed(() =>
    this.itemsSignal().flatMap(i => Array(i.cantidad).fill(i.producto))
  );

  agregar(producto: Product) {
    this.itemsSignal.update(lista => {
      const existente = lista.find(i => i.producto.id === producto.id);
      if (existente) {
        return lista.map(i =>
          i.producto.id === producto.id
            ? { ...i, cantidad: i.cantidad + 1 }
            : i
        );
      }
      return [...lista, { producto, cantidad: 1 }];
    });
  }

  aumentar(id: number) {
    this.itemsSignal.update(lista =>
      lista.map(i =>
        i.producto.id === id ? { ...i, cantidad: i.cantidad + 1 } : i
      )
    );
  }

  reducir(id: number) {
    this.itemsSignal.update(lista => {
      return lista
        .map(i =>
          i.producto.id === id ? { ...i, cantidad: i.cantidad - 1 } : i
        )
        .filter(i => i.cantidad > 0);
    });
  }

  quitar(id: number) {
    this.itemsSignal.update(lista => lista.filter(i => i.producto.id !== id));
  }

  vaciar() {
    this.itemsSignal.set([]);
  }

  total(): number {
    return this.itemsSignal().reduce(
      (acc, i) => acc + i.producto.price * i.cantidad,
      0
    );
  }

  exportarXML() {
    const items = this.itemsSignal();

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<recibo>\n`;

    for (const { producto, cantidad } of items) {
      xml += `  <producto>\n`;
      xml += `    <id>${producto.id}</id>\n`;
      xml += `    <nombre>${this.escapeXml(producto.name)}</nombre>\n`;
      xml += `    <precio>${producto.price}</precio>\n`;
      xml += `    <cantidad>${cantidad}</cantidad>\n`;
      xml += `    <subtotal>${producto.price * cantidad}</subtotal>\n`;
      if (producto.description) {
        xml += `    <descripcion>${this.escapeXml(producto.description)}</descripcion>\n`;
      }
      xml += `  </producto>\n`;
    }

    xml += `  <total>${this.total()}</total>\n`;
    xml += `</recibo>`;

    const blob = new Blob([xml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'recibo.xml';
    a.click();

    URL.revokeObjectURL(url);
  }

  private escapeXml(value: string): string {
    return value
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&apos;');
  }
}