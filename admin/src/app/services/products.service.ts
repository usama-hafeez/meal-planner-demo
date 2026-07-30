import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Product } from '../models';

const today = () => new Date().toISOString().slice(0, 10);

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBase}/products`;

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.base);
  }

  get(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.base}/${id}`);
  }

  create(product: Omit<Product, 'id' | 'createdAt' | 'priceHistory'>): Observable<Product> {
    const body: Omit<Product, 'id'> = {
      ...product,
      createdAt: today(),
      priceHistory: [{ id: 1, price: product.price, effectiveFrom: today(), effectiveTo: null }],
    };
    return this.http.post<Product>(this.base, body);
  }

  /** Mirrors the reference API: price changes append an immutable history row. */
  update(product: Product): Observable<Product> {
    return this.get(product.id).pipe(
      switchMap((previous) => {
        let priceHistory = previous.priceHistory;
        if (+previous.price !== +product.price) {
          const nextId = Math.max(0, ...priceHistory.map((row) => row.id)) + 1;
          priceHistory = [
            ...priceHistory.map((row) => (row.effectiveTo === null ? { ...row, effectiveTo: today() } : row)),
            { id: nextId, price: product.price, effectiveFrom: today(), effectiveTo: null },
          ];
        }
        const body = { ...product, priceHistory };
        return this.http.put(`${this.base}/${product.id}`, body).pipe(map(() => body));
      }),
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
