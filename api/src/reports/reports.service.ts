import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../entities';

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

/** Statuses that still require kitchen production. */
const PRODUCIBLE_STATUSES = ['Pending', 'Confirmed', 'Out for delivery'];

@Injectable()
export class ReportsService {
  constructor(@InjectRepository(Order) private readonly orders: Repository<Order>) {}

  /**
   * Daily production report: how many of each meal the kitchen must prepare for
   * a given date, grouped by delivery slot.
   */
  async dailyProduction(date: string): Promise<SlotProduction[]> {
    const orders = await this.orders.find({ where: { deliveryDate: date } });
    const producible = orders.filter((order) => PRODUCIBLE_STATUSES.includes(order.status));

    const bySlot = new Map<number, SlotProduction>();
    for (const order of producible) {
      let slot = bySlot.get(order.deliverySlotId);
      if (!slot) {
        slot = {
          slotId: order.deliverySlot.id,
          slotName: order.deliverySlot.name,
          mealTime: order.deliverySlot.mealTime,
          timeWindow: `${order.deliverySlot.startTime}–${order.deliverySlot.endTime}`,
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
            productName: item.product.name,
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

  /** Orders count (and revenue) per plan within a date range. */
  async ordersByPlan(dateFrom: string, dateTo: string) {
    const rows = await this.orders
      .createQueryBuilder('order')
      .leftJoin('order.plan', 'plan')
      .select('plan.id', 'planId')
      .addSelect('plan.name', 'planName')
      .addSelect('COUNT(order.id)', 'orderCount')
      .addSelect('SUM(order.grandTotal)', 'revenue')
      .where('order.deliveryDate BETWEEN :from AND :to', { from: dateFrom, to: dateTo })
      .andWhere('order.status != :cancelled', { cancelled: 'Cancelled' })
      .groupBy('plan.id')
      .addGroupBy('plan.name')
      .orderBy('orderCount', 'DESC')
      .getRawMany();
    return rows.map((row) => ({ ...row, orderCount: +row.orderCount, revenue: +row.revenue }));
  }
}
