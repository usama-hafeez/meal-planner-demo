import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { dayOffset } from '../../mock/seed-data';
import { PlanOrderCount, ReportsService, SlotProduction } from '../../services/reports.service';

const toIso = (date: Date): string => date.toISOString().slice(0, 10);

@Component({
  selector: 'app-reports',
  providers: [provideNativeDateAdapter()],
  imports: [
    CurrencyPipe,
    DatePipe,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatProgressSpinnerModule,
  ],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Reports</h1>
        <span class="spacer"></span>
        <mat-form-field appearance="outline" class="date-field">
          <mat-label>Production date</mat-label>
          <input matInput [matDatepicker]="picker" [formControl]="dateControl" />
          <mat-datepicker-toggle matIconSuffix [for]="picker" />
          <mat-datepicker #picker />
        </mat-form-field>
        <button mat-flat-button (click)="exportPdf()" [disabled]="production().length === 0">
          <mat-icon>picture_as_pdf</mat-icon>
          Export PDF
        </button>
      </div>

      <h2 class="section-title">
        Daily production — {{ selectedDate() | date: 'fullDate' }}
      </h2>
      <p class="section-sub">
        Meals the kitchen must prepare, grouped by delivery slot. Orders in
        Pending, Confirmed or Out-for-delivery count; Delivered and Cancelled don't.
      </p>

      @if (loading()) {
        <div class="loading-state"><mat-spinner /></div>
      } @else if (production().length === 0) {
        <mat-card appearance="outlined">
          <div class="empty-state">
            Nothing to produce on this date — try today or a nearby date.
          </div>
        </mat-card>
      } @else {
        <div class="slots">
          @for (slot of production(); track slot.slotId) {
            <mat-card appearance="outlined" class="slot-card">
              <div class="slot-head">
                <mat-icon>schedule</mat-icon>
                <div>
                  <div class="slot-name">{{ slot.slotName }} — {{ slot.mealTime }}</div>
                  <div class="slot-sub">{{ slot.timeWindow }} · {{ slot.orderCount }} orders · {{ slot.totalMeals }} meals</div>
                </div>
              </div>
              <table mat-table [dataSource]="slot.lines">
                <ng-container matColumnDef="product">
                  <th mat-header-cell *matHeaderCellDef>Meal</th>
                  <td mat-cell *matCellDef="let line">{{ line.productName }}</td>
                </ng-container>
                <ng-container matColumnDef="qty">
                  <th mat-header-cell *matHeaderCellDef class="num">Prepare</th>
                  <td mat-cell *matCellDef="let line" class="num qty">{{ line.quantity }}</td>
                </ng-container>
                <tr mat-header-row *matHeaderRowDef="productionColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: productionColumns"></tr>
              </table>
            </mat-card>
          }
        </div>
      }

      <h2 class="section-title">Orders by plan — last 14 days</h2>
      @if (byPlan().length > 0) {
        <mat-card appearance="outlined" class="table-card">
          <table mat-table [dataSource]="byPlan()">
            <ng-container matColumnDef="plan">
              <th mat-header-cell *matHeaderCellDef>Plan</th>
              <td mat-cell *matCellDef="let row">{{ row.planName }}</td>
            </ng-container>
            <ng-container matColumnDef="orders">
              <th mat-header-cell *matHeaderCellDef class="num">Orders</th>
              <td mat-cell *matCellDef="let row" class="num">{{ row.orderCount }}</td>
            </ng-container>
            <ng-container matColumnDef="revenue">
              <th mat-header-cell *matHeaderCellDef class="num">Revenue</th>
              <td mat-cell *matCellDef="let row" class="num">{{ row.revenue | currency: 'USD' }}</td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="planColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: planColumns"></tr>
          </table>
        </mat-card>
      }
    </div>
  `,
  styles: `
    .date-field {
      width: 190px;
      margin-bottom: -20px;
    }

    .section-title {
      font: var(--mat-sys-title-medium);
      margin: 24px 0 4px;
    }

    .section-sub {
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
      margin: 0 0 16px;
    }

    .slots {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 16px;
    }

    .slot-card {
      padding: 16px;
    }

    .slot-head {
      display: flex;
      gap: 12px;
      align-items: center;
      margin-bottom: 8px;

      mat-icon {
        color: var(--mat-sys-primary);
      }
    }

    .slot-name {
      font-weight: 600;
    }

    .slot-sub {
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
    }

    .num {
      text-align: right;
    }

    .qty {
      font-weight: 600;
    }
  `,
})
export class ReportsComponent implements OnInit {
  private readonly reports = inject(ReportsService);

  protected readonly dateControl = new FormControl<Date>(new Date(), { nonNullable: true });
  protected readonly selectedDate = signal<string>(dayOffset(0));
  protected readonly production = signal<SlotProduction[]>([]);
  protected readonly byPlan = signal<PlanOrderCount[]>([]);
  protected readonly loading = signal(true);

  protected readonly productionColumns = ['product', 'qty'];
  protected readonly planColumns = ['plan', 'orders', 'revenue'];

  ngOnInit(): void {
    this.loadProduction(dayOffset(0));
    this.reports.ordersByPlan(dayOffset(-13), dayOffset(0)).subscribe((rows) => this.byPlan.set(rows));
    this.dateControl.valueChanges.subscribe((date) => this.loadProduction(toIso(date)));
  }

  private loadProduction(date: string): void {
    this.loading.set(true);
    this.selectedDate.set(date);
    this.reports.dailyProduction(date).subscribe((slots) => {
      this.production.set(slots);
      this.loading.set(false);
    });
  }

  protected exportPdf(): void {
    const doc = new jsPDF();
    const date = this.selectedDate();

    doc.setFontSize(16);
    doc.text('Daily production report', 14, 18);
    doc.setFontSize(10);
    doc.setTextColor(110);
    doc.text(`Delivery date: ${date} — MealPlan Admin (portfolio demo, fictional data)`, 14, 25);

    let y = 32;
    for (const slot of this.production()) {
      doc.setFontSize(12);
      doc.setTextColor(0);
      doc.text(`${slot.slotName} — ${slot.mealTime} (${slot.timeWindow})`, 14, y);
      doc.setFontSize(9);
      doc.setTextColor(110);
      doc.text(`${slot.orderCount} orders · ${slot.totalMeals} meals`, 14, y + 5);
      autoTable(doc, {
        startY: y + 8,
        head: [['Meal', 'Prepare']],
        body: slot.lines.map((line) => [line.productName, String(line.quantity)]),
        theme: 'striped',
        styles: { fontSize: 9 },
        headStyles: { fillColor: [42, 120, 214] },
        columnStyles: { 1: { halign: 'right', cellWidth: 24 } },
        margin: { left: 14, right: 14 },
      });
      y = (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 12;
      if (y > 260) {
        doc.addPage();
        y = 18;
      }
    }

    doc.save(`daily-production-${date}.pdf`);
  }
}
