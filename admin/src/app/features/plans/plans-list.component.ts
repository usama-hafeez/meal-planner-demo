import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Plan } from '../../models';
import { PlansActions } from '../../store/plans/plans.actions';
import { plansFeature } from '../../store/plans/plans.feature';

@Component({
  selector: 'app-plans-list',
  imports: [
    CurrencyPipe,
    RouterLink,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSlideToggleModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
  ],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Plans</h1>
        <span class="spacer"></span>
        <button mat-flat-button routerLink="/plans/new">
          <mat-icon>add</mat-icon>
          New plan
        </button>
      </div>

      @if (loading()) {
        <div class="loading-state"><mat-spinner /></div>
      } @else if (plans().length === 0) {
        <mat-card appearance="outlined">
          <div class="empty-state">No plans yet — create the first one.</div>
        </mat-card>
      } @else {
        <mat-card appearance="outlined" class="table-card">
          <table mat-table [dataSource]="plans()">
            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef>Plan</th>
              <td mat-cell *matCellDef="let plan">
                <a class="plan-link" [routerLink]="['/plans', plan.id]">{{ plan.name }}</a>
                <div class="muted">{{ plan.description }}</div>
              </td>
            </ng-container>
            <ng-container matColumnDef="category">
              <th mat-header-cell *matHeaderCellDef>Category</th>
              <td mat-cell *matCellDef="let plan">
                <mat-chip-set>
                  <mat-chip>{{ plan.category }}</mat-chip>
                </mat-chip-set>
              </td>
            </ng-container>
            <ng-container matColumnDef="type">
              <th mat-header-cell *matHeaderCellDef>Type</th>
              <td mat-cell *matCellDef="let plan">{{ plan.type }}</td>
            </ng-container>
            <ng-container matColumnDef="meals">
              <th mat-header-cell *matHeaderCellDef>Meals</th>
              <td mat-cell *matCellDef="let plan">{{ plan.planProducts.length }}</td>
            </ng-container>
            <ng-container matColumnDef="price">
              <th mat-header-cell *matHeaderCellDef>Price / week</th>
              <td mat-cell *matCellDef="let plan">{{ plan.pricePerWeek | currency: 'USD' }}</td>
            </ng-container>
            <ng-container matColumnDef="published">
              <th mat-header-cell *matHeaderCellDef>Published</th>
              <td mat-cell *matCellDef="let plan">
                <mat-slide-toggle
                  [checked]="plan.published"
                  (change)="togglePublished(plan, $event.checked)"
                  matTooltip="Publish / unpublish"
                />
              </td>
            </ng-container>
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef></th>
              <td mat-cell *matCellDef="let plan">
                <button mat-icon-button [routerLink]="['/plans', plan.id]" aria-label="Edit">
                  <mat-icon>edit</mat-icon>
                </button>
                <button mat-icon-button (click)="remove(plan)" aria-label="Delete">
                  <mat-icon>delete</mat-icon>
                </button>
              </td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="columns"></tr>
            <tr mat-row *matRowDef="let row; columns: columns"></tr>
          </table>
        </mat-card>
      }
    </div>
  `,
  styles: `
    .plan-link {
      color: var(--mat-sys-primary);
      text-decoration: none;
      font-weight: 500;
    }

    .muted {
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
      max-width: 360px;
    }

    td {
      padding: 12px 16px;
    }
  `,
})
export class PlansListComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly plans = this.store.selectSignal(plansFeature.selectPlans);
  protected readonly loading = this.store.selectSignal(plansFeature.selectLoading);
  protected readonly columns = ['name', 'category', 'type', 'meals', 'price', 'published', 'actions'];

  ngOnInit(): void {
    this.store.dispatch(PlansActions.load());
  }

  protected togglePublished(plan: Plan, published: boolean): void {
    this.store.dispatch(PlansActions.setPublished({ plan, published }));
    this.snackBar.open(`"${plan.name}" ${published ? 'published' : 'unpublished'}`, undefined, { duration: 2500 });
  }

  protected remove(plan: Plan): void {
    if (!confirm(`Delete plan "${plan.name}"?`)) return;
    this.store.dispatch(PlansActions.delete({ id: plan.id }));
  }
}
