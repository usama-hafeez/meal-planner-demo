import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { Order } from '../entities';

export interface OrderFilters {
  status?: string;
  planId?: number;
  dateFrom?: string;
  dateTo?: string;
}

@Injectable()
export class OrdersService {
  constructor(@InjectRepository(Order) private readonly orders: Repository<Order>) {}

  async findAll(filters: OrderFilters) {
    const where: FindOptionsWhere<Order> = {};
    if (filters.status) where.status = filters.status;
    if (filters.planId) where.planId = filters.planId;

    let query = this.orders
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.user', 'user')
      .leftJoinAndSelect('order.plan', 'plan')
      .leftJoinAndSelect('order.deliverySlot', 'slot')
      .leftJoinAndSelect('order.items', 'items')
      .leftJoinAndSelect('items.product', 'product')
      .where(where)
      .orderBy('order.deliveryDate', 'DESC')
      .addOrderBy('order.id', 'DESC');

    if (filters.dateFrom) query = query.andWhere('order.deliveryDate >= :from', { from: filters.dateFrom });
    if (filters.dateTo) query = query.andWhere('order.deliveryDate <= :to', { to: filters.dateTo });

    return query.getMany();
  }

  async findOne(id: number) {
    const order = await this.orders.findOne({ where: { id } });
    if (!order) throw new NotFoundException(`Order ${id} not found`);
    return order;
  }

  async setStatus(id: number, status: string) {
    await this.findOne(id);
    await this.orders.update(id, { status });
    return this.findOne(id);
  }
}
