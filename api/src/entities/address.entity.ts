import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('addresses')
export class Address {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @ManyToOne(() => User, (user) => user.addresses, { onDelete: 'CASCADE' })
  user: User;

  /** e.g. 'Home', 'Office'. */
  @Column()
  label: string;

  @Column()
  line1: string;

  @Column()
  city: string;

  /** Delivery zone used for routing, e.g. 'North', 'Central'. */
  @Column()
  zone: string;

  @Column({ default: false })
  isDefault: boolean;
}
