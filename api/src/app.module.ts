import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { CodeListsModule } from './code-lists/code-lists.module';
import { DeliverySlotsModule } from './delivery-slots/delivery-slots.module';
import {
  Address,
  CodeList,
  DeliverySlot,
  Order,
  OrderItem,
  Plan,
  PlanPriceHistory,
  PlanProduct,
  Product,
  ProductPriceHistory,
  User,
} from './entities';
import { OrdersModule } from './orders/orders.module';
import { PlansModule } from './plans/plans.module';
import { ProductsModule } from './products/products.module';
import { ReportsModule } from './reports/reports.module';
import { UsersModule } from './users/users.module';

const ENTITIES = [
  Address,
  CodeList,
  DeliverySlot,
  Order,
  OrderItem,
  Plan,
  PlanPriceHistory,
  PlanProduct,
  Product,
  ProductPriceHistory,
  User,
];

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        // SQLite by default (zero setup); MySQL variant via docker-compose to match production shape.
        if (config.get('DB_TYPE') === 'mysql') {
          return {
            type: 'mysql' as const,
            host: String(config.get('MYSQL_HOST', 'localhost')),
            port: +config.get('MYSQL_PORT', 3306),
            username: String(config.get('MYSQL_USER', 'mealplan')),
            password: String(config.get('MYSQL_PASSWORD', '')),
            database: String(config.get('MYSQL_DATABASE', 'mealplan_demo')),
            entities: ENTITIES,
            synchronize: true, // demo only — use migrations in a real deployment
          };
        }
        return {
          type: 'better-sqlite3' as const,
          database: String(config.get('DB_FILE', 'mealplan-demo.sqlite')),
          entities: ENTITIES,
          synchronize: true, // demo only
        };
      },
    }),
    AuthModule,
    CodeListsModule,
    DeliverySlotsModule,
    OrdersModule,
    PlansModule,
    ProductsModule,
    ReportsModule,
    UsersModule,
  ],
})
export class AppModule {}
