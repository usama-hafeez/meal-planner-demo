import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { DeliverySlot } from '../models';

@Injectable({ providedIn: 'root' })
export class DeliverySlotsService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBase}/delivery-slots`;

  getAll(): Observable<DeliverySlot[]> {
    return this.http.get<DeliverySlot[]>(this.base);
  }

  create(slot: Omit<DeliverySlot, 'id'>): Observable<DeliverySlot> {
    return this.http.post<DeliverySlot>(this.base, slot);
  }

  update(slot: DeliverySlot): Observable<DeliverySlot> {
    return this.http.put(`${this.base}/${slot.id}`, slot).pipe(map(() => slot));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
