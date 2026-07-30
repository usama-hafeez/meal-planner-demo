import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ProductPriceHistory } from './product-price-history.entity';

/** A meal that can be composed into plans. */
@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  /** Which meal time this dish suits: Breakfast | Lunch | Dinner. */
  @Column()
  mealTime: string;

  /** Current unit price. Every change also appends an immutable price-history row. */
  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({ nullable: true })
  imageUrl: string;

  @Column({ default: true })
  active: boolean;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @OneToMany(() => ProductPriceHistory, (row) => row.product, { cascade: true })
  priceHistory: ProductPriceHistory[];
}
