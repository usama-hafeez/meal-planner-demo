import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { CodeListEntry } from '../models';

@Injectable({ providedIn: 'root' })
export class CodeListsService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBase}/code-lists`;

  getAll(): Observable<CodeListEntry[]> {
    return this.http.get<CodeListEntry[]>(this.base);
  }

  getList(listKey: string): Observable<CodeListEntry[]> {
    return this.getAll().pipe(
      map((entries) =>
        entries.filter((entry) => entry.listKey === listKey && entry.active).sort((a, b) => a.sortOrder - b.sortOrder),
      ),
    );
  }

  create(entry: Omit<CodeListEntry, 'id'>): Observable<CodeListEntry> {
    return this.http.post<CodeListEntry>(this.base, entry);
  }

  update(entry: CodeListEntry): Observable<CodeListEntry> {
    return this.http.put(`${this.base}/${entry.id}`, entry).pipe(map(() => entry));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
