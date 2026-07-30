import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Product } from './product.entity';

/** Immutable price-change rows — never updated, only appended. */
@Entity('product_price_history')
export class ProductPriceHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  productId: number;

  @ManyToOne(() => Product, (product) => product.priceHistory, { onDelete: 'CASCADE' })
  product: Product;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'date' })
  effectiveFrom: string;

  /** Null while this is the current price. */
  @Column({ type: 'date', nullable: true })
  effectiveTo: string | null;
}
