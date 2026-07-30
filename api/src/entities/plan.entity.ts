import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { PlanPriceHistory } from './plan-price-history.entity';
import { PlanProduct } from './plan-product.entity';

/** A subscription meal plan composed of products (meals). */
@Entity('plans')
export class Plan {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  /** From the 'plan-category' code-list, e.g. Vegetarian, High Protein, Family. */
  @Column()
  category: string;

  /** From the 'plan-type' code-list, e.g. Weekly, Monthly. */
  @Column()
  type: string;

  @Column('decimal', { precision: 10, scale: 2 })
  pricePerWeek: number;

  @Column({ default: false })
  published: boolean;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @OneToMany(() => PlanProduct, (pp) => pp.plan, { cascade: true })
  planProducts: PlanProduct[];

  @OneToMany(() => PlanPriceHistory, (row) => row.plan, { cascade: true })
  priceHistory: PlanPriceHistory[];
}
