import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { CodeListsService } from '../../services/code-lists.service';
import { OrdersActions } from '../../store/orders/orders.actions';
import { ordersFeature } from '../../store/orders/orders.feature';
import { PlansActions } from '../../store/plans/plans.actions';
import { plansFeature } from '../../store/plans/plans.feature';
import { StatusChipComponent } from './status-chip.component';

const toIso = (date: Date | null): string | null => (date ? date.toISOString().slice(0, 10) : null);

@Component({
  selector: 'app-orders-list',
  providers: [provideNativeDateAdapter()],
  imports: [
    CurrencyPipe,
    DatePipe,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    StatusChipComponent,
  ],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Orders</h1>
      </div>

      <mat-card appearance="outlined" class="filters" [formGroup]="filters">
        <mat-form-field appearance="outline">
          <mat-label>Status</mat-label>
          <mat-select formControlName="status">
            <mat-option [value]="null">All</mat-option>
            @for (status of statuses(); track status.id) {
              <mat-option [value]="status.code">{{ status.label }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Plan</mat-label>
          <mat-select formControlName="planId">
            <mat-option [value]="null">All</mat-option>
            @for (plan of plans(); track plan.id) {
              <mat-option [value]="plan.id">{{ plan.name }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Delivery between</mat-label>
          <mat-date-range-input [rangePicker]="picker">
            <input matStartDate formControlName="dateFrom" placeholder="From" />
            <input matEndDate formControlName="dateTo" placeholder="To" />
          </mat-date-range-input>
          <mat-datepicker-toggle matIconSuffix [for]="picker" />
          <mat-date-range-picker #picker />
        </mat-form-field>
        <button mat-stroked-button (click)="clearFilters()">
          <mat-icon>filter_alt_off</mat-icon>
          Clear
        </button>
      </mat-card>

      @if (loading()) {
        <div class="loading-state"><mat-spinner /></div>
      } @else if (filtered().length === 0) {
        <mat-card appearance="outlined">
          <div class="empty-state">No orders match the current filters.</div>
        </mat-card>
      } @else {
        <mat-card appearance="outlined" class="table-card">
          <table mat-table [dataSource]="paged()">
            <ng-container matColumnDef="orderNo">
              <th mat-header-cell *matHeaderCellDef>Order</th>
              <td mat-cell *matCellDef="let order">
                <a class="order-link" [routerLink]="['/orders', order.id]">{{ order.orderNo }}</a>
              </td>
            </ng-container>
            <ng-container matColumnDef="date">
              <th mat-header-cell *matHeaderCellDef>Delivery date</th>
              <td mat-cell *matCellDef="let order">{{ order.deliveryDate | date: 'mediumDate' }}</td>
            </ng-container>
            <ng-container matColumnDef="customer">
              <th mat-header-cell *matHeaderCellDef>Customer</th>
              <td mat-cell *matCellDef="let order">{{ order.customerName }}</td>
            </ng-container>
            <ng-container matColumnDef="plan">
              <th mat-header-cell *matHeaderCellDef>Plan</th>
              <td mat-cell *matCellDef="let order">{{ order.planName }}</td>
            </ng-container>
            <ng-container matColumnDef="slot">
              <th mat-header-cell *matHeaderCellDef>Slot</th>
              <td mat-cell *matCellDef="let order">{{ order.deliverySlotName }} ({{ order.deliverySlotWindow }})</td>
            </ng-container>
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let order"><app-status-chip [status]="order.status" /></td>
            </ng-container>
            <ng-container matColumnDef="payment">
              <th mat-header-cell *matHeaderCellDef>Payment</th>
              <td mat-cell *matCellDef="let order">
                {{ order.paymentMode }}
                <span class="muted">· {{ order.paymentStatus }}</span>
              </td>
            </ng-container>
            <ng-container matColumnDef="total">
              <th mat-header-cell *matHeaderCellDef class="num">Total</th>
              <td mat-cell *matCellDef="let order" class="num">{{ order.grandTotal | currency: 'USD' }}</td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="columns"></tr>
            <tr mat-row *matRowDef="let row; columns: columns"></tr>
          </table>
          <mat-paginator
            [length]="filtered().length"
            [pageSize]="pageSize()"
            [pageIndex]="pageIndex()"
            [pageSizeOptions]="[10, 25, 50]"
            (page)="onPage($event)"
          />
        </mat-card>
      }
    </div>
  `,
  styles: `
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
      padding: 16px 16px 0;
      margin-bottom: 16px;

      button {
        margin-bottom: 16px;
      }
    }

    .order-link {
      color: var(--mat-sys-primary);
      text-decoration: none;
      font-weight: 500;
    }

    .muted {
      color: var(--mat-sys-on-surface-variant);
      font-size: 12px;
    }

    .num {
      text-align: right;
    }

    td {
      padding: 12px 16px;
    }
  `,
})
export class OrdersListComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly fb = inject(FormBuilder);
  private readonly codeLists = inject(CodeListsService);

  protected readonly loading = this.store.selectSignal(ordersFeature.selectLoading);
  protected readonly filtered = this.store.selectSignal(ordersFeature.selectFilteredOrders);
  protected readonly plans = this.store.selectSignal(plansFeature.selectPlans);
  protected readonly statuses = toSignal(this.codeLists.getList('order-status'), { initialValue: [] });

  protected readonly pageIndex = signal(0);
  protected readonly pageSize = signal(10);
  protected readonly paged = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.filtered().slice(start, start + this.pageSize());
  });

  protected readonly columns = ['orderNo', 'date', 'customer', 'plan', 'slot', 'status', 'payment', 'total'];

  protected readonly filters = this.fb.group({
    status: this.fb.control<string | null>(null),
    planId: this.fb.control<number | null>(null),
    dateFrom: this.fb.control<Date | null>(null),
    dateTo: this.fb.control<Date | null>(null),
  });

  ngOnInit(): void {
    this.store.dispatch(OrdersActions.load());
    this.store.dispatch(PlansActions.load());
    this.filters.valueChanges.subscribe((value) => {
      this.pageIndex.set(0);
      this.store.dispatch(
        OrdersActions.setFilters({
          status: value.status ?? null,
          planId: value.planId ?? null,
          dateFrom: toIso(value.dateFrom ?? null),
          dateTo: toIso(value.dateTo ?? null),
        }),
      );
    });
  }

  protected clearFilters(): void {
    this.filters.reset();
  }

  protected onPage(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }
}
