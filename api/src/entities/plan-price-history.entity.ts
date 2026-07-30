import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Plan } from './plan.entity';

/** Immutable price-change rows for plans — appended on every price change. */
@Entity('plan_price_history')
export class PlanPriceHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  planId: number;

  @ManyToOne(() => Plan, (plan) => plan.priceHistory, { onDelete: 'CASCADE' })
  plan: Plan;

  @Column('decimal', { precision: 10, scale: 2 })
  pricePerWeek: number;

  @Column({ type: 'date' })
  effectiveFrom: string;

  @Column({ type: 'date', nullable: true })
  effectiveTo: string | null;
}
