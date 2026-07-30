import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { CodeListEntry } from '../../models';
import { CodeListsService } from '../../services/code-lists.service';

const LIST_LABELS: Record<string, string> = {
  'order-status': 'Order statuses',
  'payment-mode': 'Payment modes',
  'payment-status': 'Payment statuses',
  'plan-category': 'Plan categories',
  'plan-type': 'Plan types',
  'meal-time': 'Meal times',
};

@Component({
  selector: 'app-code-lists',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatTabsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
  ],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Code lists</h1>
      </div>
      <p class="section-sub">
        Admin-managed lookup values used across the portal (statuses, categories, meal times).
      </p>

      @if (loading()) {
        <div class="loading-state"><mat-spinner /></div>
      } @else {
        <mat-card appearance="outlined">
          <mat-tab-group (selectedIndexChange)="selectedIndex.set($event)">
            @for (listKey of listKeys(); track listKey) {
              <mat-tab [label]="labelFor(listKey)">
                <table mat-table [dataSource]="entriesFor(listKey)">
                  <ng-container matColumnDef="code">
                    <th mat-header-cell *matHeaderCellDef>Code</th>
                    <td mat-cell *matCellDef="let entry">{{ entry.code }}</td>
                  </ng-container>
                  <ng-container matColumnDef="label">
                    <th mat-header-cell *matHeaderCellDef>Label</th>
                    <td mat-cell *matCellDef="let entry">{{ entry.label }}</td>
                  </ng-container>
                  <ng-container matColumnDef="sortOrder">
                    <th mat-header-cell *matHeaderCellDef class="num">Sort</th>
                    <td mat-cell *matCellDef="let entry" class="num">{{ entry.sortOrder }}</td>
                  </ng-container>
                  <ng-container matColumnDef="active">
                    <th mat-header-cell *matHeaderCellDef>Active</th>
                    <td mat-cell *matCellDef="let entry">{{ entry.active ? 'Yes' : 'No' }}</td>
                  </ng-container>
                  <ng-container matColumnDef="actions">
                    <th mat-header-cell *matHeaderCellDef></th>
                    <td mat-cell *matCellDef="let entry">
                      <button mat-icon-button (click)="toggleActive(entry)" [attr.aria-label]="entry.active ? 'Deactivate' : 'Activate'">
                        <mat-icon>{{ entry.active ? 'toggle_on' : 'toggle_off' }}</mat-icon>
                      </button>
                    </td>
                  </ng-container>
                  <tr mat-header-row *matHeaderRowDef="columns"></tr>
                  <tr mat-row *matRowDef="let row; columns: columns"></tr>
                </table>

                <form [formGroup]="addForm" (ngSubmit)="add(listKey)" class="add-form">
                  <mat-form-field appearance="outline">
                    <mat-label>New value</mat-label>
                    <input matInput formControlName="label" placeholder="e.g. Keto" />
                  </mat-form-field>
                  <button mat-stroked-button type="submit" [disabled]="addForm.invalid">
                    <mat-icon>add</mat-icon>
                    Add value
                  </button>
                </form>
              </mat-tab>
            }
          </mat-tab-group>
        </mat-card>
      }
    </div>
  `,
  styles: `
    .section-sub {
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
      margin: -12px 0 16px;
    }

    .num {
      text-align: right;
    }

    .add-form {
      display: flex;
      gap: 12px;
      align-items: center;
      padding: 16px;

      button {
        margin-bottom: 20px;
      }
    }
  `,
})
export class CodeListsComponent {
  private readonly codeListsService = inject(CodeListsService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly fb = inject(FormBuilder);

  protected readonly entries = signal<CodeListEntry[]>([]);
  protected readonly loading = signal(true);
  protected readonly selectedIndex = signal(0);
  protected readonly columns = ['code', 'label', 'sortOrder', 'active', 'actions'];

  protected readonly listKeys = computed(() => [...new Set(this.entries().map((entry) => entry.listKey))]);

  protected readonly addForm = this.fb.nonNullable.group({
    label: ['', Validators.required],
  });

  constructor() {
    this.reload();
  }

  private reload(): void {
    this.codeListsService.getAll().subscribe((entries) => {
      this.entries.set(entries);
      this.loading.set(false);
    });
  }

  protected labelFor(listKey: string): string {
    return LIST_LABELS[listKey] ?? listKey;
  }

  protected entriesFor(listKey: string): CodeListEntry[] {
    return this.entries()
      .filter((entry) => entry.listKey === listKey)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }

  protected toggleActive(entry: CodeListEntry): void {
    this.codeListsService.update({ ...entry, active: !entry.active }).subscribe(() => this.reload());
  }

  protected add(listKey: string): void {
    if (this.addForm.invalid) return;
    const label = this.addForm.getRawValue().label.trim();
    const siblings = this.entriesFor(listKey);
    this.codeListsService
      .create({
        listKey,
        code: label,
        label,
        sortOrder: Math.max(0, ...siblings.map((entry) => entry.sortOrder)) + 1,
        active: true,
      })
      .subscribe(() => {
        this.snackBar.open(`"${label}" added`, undefined, { duration: 2500 });
        this.addForm.reset();
        this.reload();
      });
  }
}
