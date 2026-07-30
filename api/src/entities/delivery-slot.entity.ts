import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

/** A delivery window bound to a meal time, e.g. Breakfast 07:00–09:00. */
@Entity('delivery_slots')
export class DeliverySlot {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  /** Breakfast | Lunch | Dinner (from the 'meal-time' code-list). */
  @Column()
  mealTime: string;

  /** 24h HH:mm. */
  @Column()
  startTime: string;

  @Column()
  endTime: string;

  @Column({ default: true })
  active: boolean;
}
