import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { Order, OrderStatus } from '../../models';
import { CodeListsService } from '../../services/code-lists.service';
import { OrdersService } from '../../services/orders.service';
import { StatusChipComponent } from './status-chip.component';

@Component({
  selector: 'app-order-detail',
  imports: [
    CurrencyPipe,
    DatePipe,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatFormFieldModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    StatusChipComponent,
  ],
  template: `
    <div class="page">
      @if (!order()) {
        <div class="loading-state"><mat-spinner /></div>
      } @else {
        @let o = order()!;
        <div class="page-header">
          <button mat-icon-button routerLink="/orders" aria-label="Back">
            <mat-icon>arrow_back</mat-icon>
          </button>
          <h1>Order {{ o.orderNo }}</h1>
          <app-status-chip [status]="o.status" />
          <span class="spacer"></span>
          <mat-form-field appearance="outline" class="status-select">
            <mat-label>Change status</mat-label>
            <mat-select [formControl]="statusControl" (selectionChange)="changeStatus($event.value)">
              @for (status of statuses(); track status.id) {
                <mat-option [value]="status.code">{{ status.label }}</mat-option>
              }
            </mat-select>
          </mat-form-field>
        </div>

        <div class="cards">
          <mat-card appearance="outlined" class="pad">
            <mat-card-title>Delivery</mat-card-title>
            <dl>
              <dt>Customer</dt>
              <dd>{{ o.customerName }}</dd>
              <dt>Plan</dt>
              <dd>{{ o.planName }}</dd>
              <dt>Date</dt>
              <dd>{{ o.deliveryDate | date: 'fullDate' }}</dd>
              <dt>Slot</dt>
              <dd>{{ o.deliverySlotName }} · {{ o.deliverySlotWindow }}</dd>
              <dt>Payment</dt>
              <dd>{{ o.paymentMode }} · {{ o.paymentStatus }}</dd>
              @if (o.notes) {
                <dt>Notes</dt>
                <dd>{{ o.notes }}</dd>
              }
            </dl>
          </mat-card>

          <mat-card appearance="outlined" class="pad">
            <mat-card-title>Financial breakdown</mat-card-title>
            <table mat-table [dataSource]="o.items" class="items">
              <ng-container matColumnDef="product">
                <th mat-header-cell *matHeaderCellDef>Meal</th>
                <td mat-cell *matCellDef="let item">
                  {{ item.productName }}
                  <span class="muted">· {{ item.mealTime }}</span>
                </td>
              </ng-container>
              <ng-container matColumnDef="qty">
                <th mat-header-cell *matHeaderCellDef class="num">Qty</th>
                <td mat-cell *matCellDef="let item" class="num">{{ item.quantity }}</td>
              </ng-container>
              <ng-container matColumnDef="unit">
                <th mat-header-cell *matHeaderCellDef class="num">Unit</th>
                <td mat-cell *matCellDef="let item" class="num">{{ item.unitPrice | currency: 'USD' }}</td>
              </ng-container>
              <ng-container matColumnDef="total">
                <th mat-header-cell *matHeaderCellDef class="num">Total</th>
                <td mat-cell *matCellDef="let item" class="num">{{ item.lineTotal | currency: 'USD' }}</td>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="itemColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: itemColumns"></tr>
            </table>
            <mat-divider />
            <dl class="totals">
              <dt>Subtotal</dt>
              <dd>{{ o.subtotal | currency: 'USD' }}</dd>
              @if (o.discountAmount > 0) {
                <dt>Discount</dt>
                <dd>-{{ o.discountAmount | currency: 'USD' }}</dd>
              }
              <dt>Tax</dt>
              <dd>{{ o.taxAmount | currency: 'USD' }}</dd>
              <dt class="grand">Grand total</dt>
              <dd class="grand">{{ o.grandTotal | currency: 'USD' }}</dd>
            </dl>
          </mat-card>
        </div>
      }
    </div>
  `,
  styles: `
    .cards {
      display: grid;
      grid-template-columns: 1fr 1.4fr;
      gap: 16px;
      align-items: start;
    }

    .pad {
      padding: 16px;
    }

    dl {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 8px 16px;
      margin: 16px 0 0;

      dt {
        color: var(--mat-sys-on-surface-variant);
        font: var(--mat-sys-body-small);
        align-self: center;
      }

      dd {
        margin: 0;
      }
    }

    .items {
      margin-top: 8px;
    }

    .totals {
      max-width: 320px;
      margin-left: auto;

      dd {
        text-align: right;
      }

      .grand {
        font-weight: 700;
        font-size: 1.05em;
      }
    }

    .status-select {
      width: 200px;
      margin-bottom: -20px;
    }

    .muted {
      color: var(--mat-sys-on-surface-variant);
      font-size: 12px;
    }

    .num {
      text-align: right;
    }

    @media (max-width: 900px) {
      .cards {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class OrderDetailComponent implements OnInit {
  private readonly ordersService = inject(OrdersService);
  private readonly codeLists = inject(CodeListsService);
  private readonly snackBar = inject(MatSnackBar);

  readonly id = input.required<string>();

  protected readonly order = signal<Order | null>(null);
  protected readonly statuses = toSignal(this.codeLists.getList('order-status'), { initialValue: [] });
  protected readonly statusControl = new FormControl<OrderStatus | null>(null);
  protected readonly itemColumns = ['product', 'qty', 'unit', 'total'];

  ngOnInit(): void {
    this.ordersService.get(+this.id()).subscribe((order) => {
      this.order.set(order);
      this.statusControl.setValue(order.status, { emitEvent: false });
    });
  }

  protected changeStatus(status: OrderStatus): void {
    const current = this.order();
    if (!current || status === current.status) return;
    this.ordersService.setStatus(current.id, status).subscribe((updated) => {
      this.order.set(updated);
      this.snackBar.open(`Status changed to "${status}"`, undefined, { duration: 2500 });
    });
  }
}
