import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Plan } from './plan.entity';
import { Product } from './product.entity';

/** Composition row: which meals a plan includes, at which meal time, how many per delivery day. */
@Entity('plan_products')
export class PlanProduct {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  planId: number;

  @ManyToOne(() => Plan, (plan) => plan.planProducts, { onDelete: 'CASCADE' })
  plan: Plan;

  @Column()
  productId: number;

  @ManyToOne(() => Product, { eager: true })
  product: Product;

  /** Breakfast | Lunch | Dinner — drives the daily production report grouping. */
  @Column()
  mealTime: string;

  @Column({ default: 1 })
  quantityPerDay: number;
}
