/**
 * Seeds the reference API database from the SAME fictional dataset the Angular
 * mock API uses (admin/src/app/mock/seed-data.ts) — one source of truth.
 *
 * Run with: npm run seed
 */
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import {
  CODE_LISTS,
  DELIVERY_SLOTS,
  ORDERS,
  PLANS,
  PRODUCTS,
  USERS,
} from '../../../admin/src/app/mock/seed-data';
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
} from '../entities';

const dataSource = new DataSource({
  type: 'better-sqlite3',
  database: process.env.DB_FILE ?? 'mealplan-demo.sqlite',
  entities: [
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
  ],
  synchronize: true,
});

async function seed() {
  await dataSource.initialize();

  // Wipe in FK-safe order, then re-insert.
  for (const entity of [OrderItem, Order, PlanProduct, PlanPriceHistory, Plan, ProductPriceHistory, Product, Address, User, DeliverySlot, CodeList]) {
    await dataSource.getRepository(entity).clear();
  }

  await dataSource.getRepository(CodeList).save(
    CODE_LISTS.map(({ id: _id, ...code }) => code),
  );

  await dataSource.getRepository(DeliverySlot).save(DELIVERY_SLOTS.map(({ ...slot }) => slot));

  await dataSource.getRepository(User).save(
    USERS.map((user) => ({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      role: user.role,
      active: user.active,
      addresses: user.addresses.map(({ id: _id, ...addr }) => addr),
    })),
  );

  await dataSource.getRepository(Product).save(
    PRODUCTS.map((product) => ({
      id: product.id,
      name: product.name,
      description: product.description,
      mealTime: product.mealTime,
      price: product.price,
      imageUrl: product.imageUrl,
      active: product.active,
      priceHistory: product.priceHistory.map((row) => ({
        price: row.price,
        effectiveFrom: row.effectiveFrom,
        effectiveTo: row.effectiveTo,
      })),
    })),
  );

  await dataSource.getRepository(Plan).save(
    PLANS.map((plan) => ({
      id: plan.id,
      name: plan.name,
      description: plan.description,
      category: plan.category,
      type: plan.type,
      pricePerWeek: plan.pricePerWeek,
      published: plan.published,
      planProducts: plan.planProducts.map((pp) => ({
        productId: pp.productId,
        mealTime: pp.mealTime,
        quantityPerDay: pp.quantityPerDay,
      })),
      priceHistory: plan.priceHistory.map((row) => ({
        pricePerWeek: row.price,
        effectiveFrom: row.effectiveFrom,
        effectiveTo: row.effectiveTo,
      })),
    })),
  );

  await dataSource.getRepository(Order).save(
    ORDERS.map((order) => ({
      id: order.id,
      orderNo: order.orderNo,
      userId: order.userId,
      planId: order.planId,
      deliverySlotId: order.deliverySlotId,
      deliveryDate: order.deliveryDate,
      status: order.status,
      paymentMode: order.paymentMode,
      paymentStatus: order.paymentStatus,
      subtotal: order.subtotal,
      taxAmount: order.taxAmount,
      discountAmount: order.discountAmount,
      grandTotal: order.grandTotal,
      notes: order.notes,
      items: order.items.map((item) => ({
        productId: item.productId,
        mealTime: item.mealTime,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal: item.lineTotal,
      })),
    })),
  );

  const counts = {
    codeLists: CODE_LISTS.length,
    deliverySlots: DELIVERY_SLOTS.length,
    users: USERS.length,
    products: PRODUCTS.length,
    plans: PLANS.length,
    orders: ORDERS.length,
  };
  console.log('Seed complete:', counts);
  console.log('Sign in with admin@mealplan.demo / demo1234 (any 6-digit OTP).');
  await dataSource.destroy();
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
