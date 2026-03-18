import {Injectable} from '@angular/core';//Importa decorador injectable
import { Product } from '../models/producto';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
@Injectable({providedIn : 'root'}) //Decorador injectable una sola instancia, servicio global
export class ProductsService{
    constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    // Pedimos el XML como texto plano
    return this.http.get('assets/productos.xml', { responseType: 'text' }).pipe(
      map((xmlText) => this.parseProductsXml(xmlText))
    );
  }

  private parseProductsXml(xmlText: string): Product[] {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, 'application/xml');

    // Si el XML está mal formado, normalmente aparece <parsererror>
    if (doc.getElementsByTagName('parsererror').length > 0) {
      return [];
    }

    const nodes = Array.from(doc.getElementsByTagName('producto'));

    return nodes.map((node) => ({
      id: this.getNumber(node, 'id'),
      name: this.getText(node, 'nombre'),
      price: this.getNumber(node, 'precio'),
      imageUrl: this.getText(node, 'imagen'),
      category: this.getText(node, 'categoria'),
      description: this.getText(node, 'descripcion'),
      inStock: this.getBoolean(node, 'disponible'),
    }));
  }

  private getText(parent: Element, tag: string): string {
    return parent.getElementsByTagName(tag)[0]?.textContent?.trim() ?? '';
  }

  private getNumber(parent: Element, tag: string): number {
    const value = this.getText(parent, tag);
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }

    private getBoolean(parent: Element, tag: string): boolean {
    const value = this.getText(parent, tag).toLowerCase();
    return value === 'true' || value === '1' || value === 'yes';
  }


}