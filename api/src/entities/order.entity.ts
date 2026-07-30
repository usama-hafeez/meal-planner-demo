import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { DeliverySlot } from './delivery-slot.entity';
import { OrderItem } from './order-item.entity';
import { Plan } from './plan.entity';
import { User } from './user.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  orderNo: string;

  @Column()
  userId: number;

  @ManyToOne(() => User, { eager: true })
  user: User;

  @Column()
  planId: number;

  @ManyToOne(() => Plan, { eager: true })
  plan: Plan;

  @Column()
  deliverySlotId: number;

  @ManyToOne(() => DeliverySlot, { eager: true })
  deliverySlot: DeliverySlot;

  @Column({ type: 'date' })
  deliveryDate: string;

  /** From the 'order-status' code-list: Pending | Confirmed | Out for delivery | Delivered | Cancelled. */
  @Column({ default: 'Pending' })
  status: string;

  /** From the 'payment-mode' code-list: Card | Cash on delivery | Wallet. */
  @Column()
  paymentMode: string;

  @Column({ default: 'Unpaid' })
  paymentStatus: string;

  @Column('decimal', { precision: 10, scale: 2 })
  subtotal: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  taxAmount: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  discountAmount: number;

  @Column('decimal', { precision: 10, scale: 2 })
  grandTotal: number;

  @Column({ nullable: true })
  notes: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true, eager: true })
  items: OrderItem[];
}
