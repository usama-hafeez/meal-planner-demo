import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product, ProductPriceHistory } from '../entities';

export interface SaveProductDto {
  name: string;
  description: string;
  mealTime: string;
  price: number;
  imageUrl?: string;
  active?: boolean;
}

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly products: Repository<Product>,
    @InjectRepository(ProductPriceHistory) private readonly priceHistory: Repository<ProductPriceHistory>,
  ) {}

  findAll() {
    return this.products.find({ relations: { priceHistory: true } });
  }

  async findOne(id: number) {
    const product = await this.products.findOne({ where: { id }, relations: { priceHistory: true } });
    if (!product) throw new NotFoundException(`Product ${id} not found`);
    return product;
  }

  async create(dto: SaveProductDto) {
    const today = new Date().toISOString().slice(0, 10);
    const product = await this.products.save(
      this.products.create({
        ...dto,
        priceHistory: [this.priceHistory.create({ price: dto.price, effectiveFrom: today, effectiveTo: null })],
      }),
    );
    return this.findOne(product.id);
  }

  async update(id: number, dto: SaveProductDto) {
    const product = await this.findOne(id);
    // Immutable price history: close the open row, append the new one.
    if (+dto.price !== +product.price) {
      const today = new Date().toISOString().slice(0, 10);
      const current = product.priceHistory.find((row) => row.effectiveTo === null);
      if (current) await this.priceHistory.update(current.id, { effectiveTo: today });
      await this.priceHistory.save(
        this.priceHistory.create({ productId: id, price: dto.price, effectiveFrom: today, effectiveTo: null }),
      );
    }
    await this.products.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.products.delete(id);
    return { deleted: true };
  }
}
