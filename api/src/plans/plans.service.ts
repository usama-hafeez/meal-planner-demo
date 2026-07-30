import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Plan, PlanPriceHistory, PlanProduct } from '../entities';

export interface SavePlanDto {
  name: string;
  description: string;
  category: string;
  type: string;
  pricePerWeek: number;
  published?: boolean;
  planProducts?: { productId: number; mealTime: string; quantityPerDay: number }[];
}

@Injectable()
export class PlansService {
  constructor(
    @InjectRepository(Plan) private readonly plans: Repository<Plan>,
    @InjectRepository(PlanProduct) private readonly planProducts: Repository<PlanProduct>,
    @InjectRepository(PlanPriceHistory) private readonly priceHistory: Repository<PlanPriceHistory>,
  ) {}

  findAll() {
    return this.plans.find({ relations: { planProducts: true, priceHistory: true } });
  }

  async findOne(id: number) {
    const plan = await this.plans.findOne({
      where: { id },
      relations: { planProducts: true, priceHistory: true },
    });
    if (!plan) throw new NotFoundException(`Plan ${id} not found`);
    return plan;
  }

  async create(dto: SavePlanDto) {
    const today = new Date().toISOString().slice(0, 10);
    const plan = await this.plans.save(
      this.plans.create({
        ...dto,
        planProducts: dto.planProducts?.map((pp) => this.planProducts.create(pp)),
        priceHistory: [
          this.priceHistory.create({ pricePerWeek: dto.pricePerWeek, effectiveFrom: today, effectiveTo: null }),
        ],
      }),
    );
    return this.findOne(plan.id);
  }

  async update(id: number, dto: SavePlanDto) {
    const plan = await this.findOne(id);
    // Price changes append an immutable history row and close the previous one.
    if (+dto.pricePerWeek !== +plan.pricePerWeek) {
      const today = new Date().toISOString().slice(0, 10);
      const current = plan.priceHistory.find((row) => row.effectiveTo === null);
      if (current) await this.priceHistory.update(current.id, { effectiveTo: today });
      await this.priceHistory.save(
        this.priceHistory.create({ planId: id, pricePerWeek: dto.pricePerWeek, effectiveFrom: today, effectiveTo: null }),
      );
    }
    if (dto.planProducts) {
      await this.planProducts.delete({ planId: id });
      await this.planProducts.save(dto.planProducts.map((pp) => this.planProducts.create({ ...pp, planId: id })));
    }
    const { planProducts: _pp, ...fields } = dto;
    await this.plans.update(id, fields);
    return this.findOne(id);
  }

  async setPublished(id: number, published: boolean) {
    await this.findOne(id);
    await this.plans.update(id, { published });
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.plans.delete(id);
    return { deleted: true };
  }
}
