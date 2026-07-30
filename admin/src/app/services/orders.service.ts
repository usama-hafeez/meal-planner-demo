import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Order, OrderStatus } from '../models';

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBase}/orders`;

  getAll(): Observable<Order[]> {
    return this.http.get<Order[]>(this.base);
  }

  get(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.base}/${id}`);
  }

  setStatus(id: number, status: OrderStatus): Observable<Order> {
    return this.get(id).pipe(
      switchMap((order) => {
        const body = { ...order, status };
        return this.http.put(`${this.base}/${id}`, body).pipe(map(() => body));
      }),
    );
  }
}
