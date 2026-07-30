import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { NgxChartsModule, ScaleType } from '@swimlane/ngx-charts';
import { dayOffset } from '../../mock/seed-data';
import { OrdersActions } from '../../store/orders/orders.actions';
import { ordersFeature } from '../../store/orders/orders.feature';
import { PlansActions } from '../../store/plans/plans.actions';
import { plansFeature } from '../../store/plans/plans.feature';

/** Single-measure charts → one hue (validated categorical slot 1). */
const CHART_SCHEME = {
  name: 'demo',
  selectable: false,
  group: ScaleType.Ordinal,
  domain: ['#2a78d6'],
};

@Component({
  selector: 'app-dashboard',
  imports: [
    CurrencyPipe,
    DecimalPipe,
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    NgxChartsModule,
  ],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Dashboard</h1>
      </div>

      @if (loading()) {
        <div class="loading-state"><mat-spinner /></div>
      } @else {
        <div class="kpis">
          <mat-card appearance="outlined" class="kpi">
            <div class="kpi-label"><mat-icon>menu_book</mat-icon> Published plans</div>
            <div class="kpi-value">{{ publishedPlans() }}</div>
            <a routerLink="/plans" class="kpi-link">Manage plans</a>
          </mat-card>
          <mat-card appearance="outlined" class="kpi">
            <div class="kpi-label"><mat-icon>today</mat-icon> Orders today</div>
            <div class="kpi-value">{{ ordersToday() }}</div>
            <a routerLink="/orders" class="kpi-link">View orders</a>
          </mat-card>
          <mat-card appearance="outlined" class="kpi">
            <div class="kpi-label"><mat-icon>payments</mat-icon> Revenue (14 days)</div>
            <div class="kpi-value">{{ revenue14d() | currency: 'USD' : 'symbol' : '1.0-0' }}</div>
            <span class="kpi-link muted">Delivered &amp; in-flight, excl. cancelled</span>
          </mat-card>
          <mat-card appearance="outlined" class="kpi">
            <div class="kpi-label"><mat-icon>skillet</mat-icon> Meals to prepare today</div>
            <div class="kpi-value">{{ mealsToday() | number }}</div>
            <a routerLink="/reports" class="kpi-link">Daily production report</a>
          </mat-card>
        </div>

        <div class="charts">
          <mat-card appearance="outlined" class="chart-card">
            <h2>Orders per day — last 14 days</h2>
            <div class="chart">
              <ngx-charts-line-chart
                [results]="ordersTrend()"
                [scheme]="scheme"
                [xAxis]="true"
                [yAxis]="true"
                [roundDomains]="true"
                [yAxisTickFormatting]="intTick"
                [animations]="false"
              />
            </div>
          </mat-card>
          <mat-card appearance="outlined" class="chart-card">
            <h2>Orders by plan — last 14 days</h2>
            <div class="chart">
              <ngx-charts-bar-horizontal
                [results]="ordersByPlan()"
                [scheme]="scheme"
                [xAxis]="true"
                [yAxis]="true"
                [roundDomains]="true"
                [roundEdges]="true"
                [xAxisTickFormatting]="intTick"
                [animations]="false"
              />
            </div>
          </mat-card>
        </div>
      }
    </div>
  `,
  styles: `
    .kpis {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
      margin-bottom: 16px;
    }

    .kpi {
      padding: 16px;
    }

    .kpi-label {
      display: flex;
      align-items: center;
      gap: 8px;
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);

      mat-icon {
        font-size: 18px;
        width: 18px;
        height: 18px;
        color: var(--mat-sys-primary);
      }
    }

    .kpi-value {
      font-size: 32px;
      font-weight: 600;
      margin: 8px 0 4px;
    }

    .kpi-link {
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-primary);
      text-decoration: none;
    }

    .muted {
      color: var(--mat-sys-on-surface-variant);
    }

    .charts {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .chart-card {
      padding: 16px;

      h2 {
        font: var(--mat-sys-title-medium);
        margin: 0 0 8px;
      }
    }

    .chart {
      height: 280px;
    }

    @media (max-width: 900px) {
      .charts {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class DashboardComponent implements OnInit {
  private readonly store = inject(Store);

  protected readonly scheme = CHART_SCHEME;

  /** Count axes: whole numbers only. */
  protected readonly intTick = (value: number): string => (Number.isInteger(value) ? String(value) : '');

  private readonly orders = this.store.selectSignal(ordersFeature.selectOrders);
  private readonly plans = this.store.selectSignal(plansFeature.selectPlans);
  protected readonly loading = this.store.selectSignal(ordersFeature.selectLoading);

  protected readonly publishedPlans = computed(() => this.plans().filter((plan) => plan.published).length);

  protected readonly ordersToday = computed(() => {
    const today = dayOffset(0);
    return this.orders().filter((order) => order.deliveryDate === today && order.status !== 'Cancelled').length;
  });

  protected readonly revenue14d = computed(() => {
    const from = dayOffset(-13);
    const to = dayOffset(0);
    return this.orders()
      .filter((order) => order.status !== 'Cancelled' && order.deliveryDate >= from && order.deliveryDate <= to)
      .reduce((sum, order) => sum + order.grandTotal, 0);
  });

  protected readonly mealsToday = computed(() => {
    const today = dayOffset(0);
    return this.orders()
      .filter((order) => order.deliveryDate === today && order.status !== 'Cancelled' && order.status !== 'Delivered')
      .flatMap((order) => order.items)
      .reduce((sum, item) => sum + item.quantity, 0);
  });

  protected readonly ordersTrend = computed(() => {
    const days = Array.from({ length: 14 }, (_, i) => dayOffset(i - 13));
    const orders = this.orders().filter((order) => order.status !== 'Cancelled');
    return [
      {
        name: 'Orders',
        series: days.map((date) => ({
          name: date.slice(5),
          value: orders.filter((order) => order.deliveryDate === date).length,
        })),
      },
    ];
  });

  protected readonly ordersByPlan = computed(() => {
    const from = dayOffset(-13);
    const to = dayOffset(0);
    const counts = new Map<string, number>();
    for (const order of this.orders()) {
      if (order.status === 'Cancelled' || order.deliveryDate < from || order.deliveryDate > to) continue;
      counts.set(order.planName, (counts.get(order.planName) ?? 0) + 1);
    }
    return [...counts.entries()]
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  });

  ngOnInit(): void {
    this.store.dispatch(OrdersActions.load());
    this.store.dispatch(PlansActions.load());
  }
}
