/**
 * Shared domain models — pure TypeScript, no Angular imports.
 * Used by the Angular app, the in-memory mock API, and the NestJS seeder.
 * All data in this demo is fictional.
 */

export type MealTime = 'Breakfast' | 'Lunch' | 'Dinner';

export type OrderStatus = 'Pending' | 'Confirmed' | 'Out for delivery' | 'Delivered' | 'Cancelled';

export interface CodeListEntry {
  id: number;
  /** 'order-status' | 'payment-mode' | 'payment-status' | 'plan-category' | 'plan-type' | 'meal-time' */
  listKey: string;
  code: string;
  label: string;
  sortOrder: number;
  active: boolean;
}

export interface PriceHistoryRow {
  id: number;
  price: number;
  /** YYYY-MM-DD */
  effectiveFrom: string;
  /** Null while current. */
  effectiveTo: string | null;
}

/** A meal that can be composed into plans. */
export interface Product {
  id: number;
  name: string;
  description: string;
  mealTime: MealTime;
  price: number;
  imageUrl?: string;
  active: boolean;
  createdAt: string;
  priceHistory: PriceHistoryRow[];
}

/** Composition row: a meal inside a plan. */
export interface PlanProduct {
  productId: number;
  productName: string;
  mealTime: MealTime;
  quantityPerDay: number;
}

export interface Plan {
  id: number;
  name: string;
  description: string;
  category: string;
  type: string;
  pricePerWeek: number;
  published: boolean;
  createdAt: string;
  planProducts: PlanProduct[];
  priceHistory: PriceHistoryRow[];
}

export interface DeliverySlot {
  id: number;
  name: string;
  mealTime: MealTime;
  /** 24h HH:mm */
  startTime: string;
  endTime: string;
  active: boolean;
}

export interface Address {
  id: number;
  label: string;
  line1: string;
  city: string;
  zone: string;
  isDefault: boolean;
}

export interface AppUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'admin' | 'customer';
  active: boolean;
  createdAt: string;
  addresses: Address[];
}

export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  mealTime: MealTime;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: number;
  orderNo: string;
  userId: number;
  customerName: string;
  planId: number;
  planName: string;
  deliverySlotId: number;
  deliverySlotName: string;
  deliverySlotWindow: string;
  /** YYYY-MM-DD */
  deliveryDate: string;
  status: OrderStatus;
  paymentMode: string;
  paymentStatus: string;
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  grandTotal: number;
  notes?: string;
  createdAt: string;
  items: OrderItem[];
}
