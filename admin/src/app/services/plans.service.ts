import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Plan } from '../models';

const today = () => new Date().toISOString().slice(0, 10);

@Injectable({ providedIn: 'root' })
export class PlansService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBase}/plans`;

  getAll(): Observable<Plan[]> {
    return this.http.get<Plan[]>(this.base);
  }

  get(id: number): Observable<Plan> {
    return this.http.get<Plan>(`${this.base}/${id}`);
  }

  create(plan: Omit<Plan, 'id' | 'createdAt' | 'priceHistory'>): Observable<Plan> {
    const body: Omit<Plan, 'id'> = {
      ...plan,
      createdAt: today(),
      priceHistory: [{ id: 1, price: plan.pricePerWeek, effectiveFrom: today(), effectiveTo: null }],
    };
    return this.http.post<Plan>(this.base, body);
  }

  /**
   * Price changes append an immutable price-history row (and close the open
   * one) — same behaviour as the reference API.
   */
  update(plan: Plan): Observable<Plan> {
    return this.get(plan.id).pipe(
      switchMap((previous) => {
        let priceHistory = previous.priceHistory;
        if (+previous.pricePerWeek !== +plan.pricePerWeek) {
          const nextId = Math.max(0, ...priceHistory.map((row) => row.id)) + 1;
          priceHistory = [
            ...priceHistory.map((row) => (row.effectiveTo === null ? { ...row, effectiveTo: today() } : row)),
            { id: nextId, price: plan.pricePerWeek, effectiveFrom: today(), effectiveTo: null },
          ];
        }
        const body = { ...plan, priceHistory };
        // in-memory-web-api returns 204 for PUT; emit the updated entity ourselves
        return this.http.put(`${this.base}/${plan.id}`, body).pipe(map(() => body));
      }),
    );
  }

  setPublished(plan: Plan, published: boolean): Observable<Plan> {
    const body = { ...plan, published };
    return this.http.put(`${this.base}/${plan.id}`, body).pipe(map(() => body));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
