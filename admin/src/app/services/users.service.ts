import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { AppUser } from '../models';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBase}/users`;

  getCustomers(): Observable<AppUser[]> {
    return this.http.get<AppUser[]>(this.base).pipe(
      map((users) => users.filter((user) => user.role === 'customer')),
    );
  }

  get(id: number): Observable<AppUser> {
    return this.http.get<AppUser>(`${this.base}/${id}`);
  }
}
