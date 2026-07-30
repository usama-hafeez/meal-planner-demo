import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Order } from '../models';
import { OrdersService } from './orders.service';

export interface ProductionLine {
  productId: number;
  productName: string;
  mealTime: string;
  quantity: number;
}

export interface SlotProduction {
  slotId: number;
  slotName: string;
  mealTime: string;
  timeWindow: string;
  orderCount: number;
  lines: ProductionLine[];
  totalMeals: number;
}

export interface PlanOrderCount {
  planId: number;
  planName: string;
  orderCount: number;
  revenue: number;
}

/** Statuses that still require kitchen production. */
const PRODUCIBLE_STATUSES = ['Pending', 'Confirmed', 'Out for delivery'];

/**
 * Report aggregations — same logic as the reference API's ReportsService, run
 * client-side so the deployed demo needs no backend.
 */
@Injectable({ providedIn: 'root' })
export class ReportsService {
  private readonly orders = inject(OrdersService);

  /** Meals the kitchen must prepare for a date, grouped by delivery slot. */
  dailyProduction(date: string): Observable<SlotProduction[]> {
    return this.orders.getAll().pipe(map((orders) => aggregateProduction(orders, date)));
  }

  /** Orders count + revenue per plan within a date range (cancelled excluded). */
  ordersByPlan(dateFrom: string, dateTo: string): Observable<PlanOrderCount[]> {
    return this.orders.getAll().pipe(
      map((orders) => {
        const byPlan = new Map<number, PlanOrderCount>();
        for (const order of orders) {
          if (order.status === 'Cancelled') continue;
          if (order.deliveryDate < dateFrom || order.deliveryDate > dateTo) continue;
          const entry = byPlan.get(order.planId) ?? {
            planId: order.planId,
            planName: order.planName,
            orderCount: 0,
            revenue: 0,
          };
          entry.orderCount++;
          entry.revenue = Math.round((entry.revenue + order.grandTotal) * 100) / 100;
          byPlan.set(order.planId, entry);
        }
        return [...byPlan.values()].sort((a, b) => b.orderCount - a.orderCount);
      }),
    );
  }
}

export function aggregateProduction(orders: Order[], date: string): SlotProduction[] {
  const producible = orders.filter(
    (order) => order.deliveryDate === date && PRODUCIBLE_STATUSES.includes(order.status),
  );

  const bySlot = new Map<number, SlotProduction>();
  for (const order of producible) {
    let slot = bySlot.get(order.deliverySlotId);
    if (!slot) {
      slot = {
        slotId: order.deliverySlotId,
        slotName: order.deliverySlotName,
        mealTime: order.items[0]?.mealTime ?? '',
        timeWindow: order.deliverySlotWindow,
        orderCount: 0,
        lines: [],
        totalMeals: 0,
      };
      bySlot.set(order.deliverySlotId, slot);
    }
    slot.orderCount++;
    for (const item of order.items) {
      const line = slot.lines.find((l) => l.productId === item.productId);
      if (line) {
        line.quantity += item.quantity;
      } else {
        slot.lines.push({
          productId: item.productId,
          productName: item.productName,
          mealTime: item.mealTime,
          quantity: item.quantity,
        });
      }
      slot.totalMeals += item.quantity;
    }
  }

  return [...bySlot.values()]
    .map((slot) => ({ ...slot, lines: slot.lines.sort((a, b) => b.quantity - a.quantity) }))
    .sort((a, b) => a.timeWindow.localeCompare(b.timeWindow));
}
