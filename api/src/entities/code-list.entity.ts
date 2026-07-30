import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

/** Admin-managed lookup values: order statuses, payment modes, plan categories, meal times. */
@Entity('code_lists')
export class CodeList {
  @PrimaryGeneratedColumn()
  id: number;

  /** Which list this value belongs to, e.g. 'order-status', 'payment-mode', 'plan-category', 'plan-type', 'meal-time'. */
  @Column()
  listKey: string;

  @Column()
  code: string;

  @Column()
  label: string;

  @Column({ default: 0 })
  sortOrder: number;

  @Column({ default: true })
  active: boolean;
}
