/**
 * Fictional seed dataset — single source of truth for both the Angular
 * in-memory mock API and the NestJS reference seeder.
 *
 * DEMO DATA — NOT REAL. Names, prices and orders are invented for a
 * portfolio demonstration. Dates are generated relative to "today" so the
 * dashboard and reports always show recent activity.
 */
import {
  AppUser,
  CodeListEntry,
  DeliverySlot,
  MealTime,
  Order,
  OrderItem,
  OrderStatus,
  Plan,
  Product,
} from '../models';

/** YYYY-MM-DD for today + offset days. */
export function dayOffset(offset: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
}

const round2 = (value: number) => Math.round(value * 100) / 100;

// ---------------------------------------------------------------------------
// Code lists
// ---------------------------------------------------------------------------

let codeId = 0;
const list = (listKey: string, codes: string[]): CodeListEntry[] =>
  codes.map((code, index) => ({
    id: ++codeId,
    listKey,
    code,
    label: code,
    sortOrder: index + 1,
    active: true,
  }));

export const CODE_LISTS: CodeListEntry[] = [
  ...list('meal-time', ['Breakfast', 'Lunch', 'Dinner']),
  ...list('plan-category', ['Vegetarian', 'High Protein', 'Family', 'Balanced']),
  ...list('plan-type', ['Weekly', 'Monthly']),
  ...list('order-status', ['Pending', 'Confirmed', 'Out for delivery', 'Delivered', 'Cancelled']),
  ...list('payment-mode', ['Card', 'Cash on delivery', 'Wallet']),
  ...list('payment-status', ['Paid', 'Unpaid', 'Refunded']),
];

// ---------------------------------------------------------------------------
// Products (meals) — price history rows are immutable, newest row is open-ended
// ---------------------------------------------------------------------------

let priceRowId = 0;
const history = (steps: [number, number][]): Product['priceHistory'] =>
  steps.map(([price, fromOffset], index) => ({
    id: ++priceRowId,
    price,
    effectiveFrom: dayOffset(fromOffset),
    effectiveTo: index < steps.length - 1 ? dayOffset(steps[index + 1][1]) : null,
  }));

const product = (
  id: number,
  name: string,
  mealTime: MealTime,
  description: string,
  priceSteps: [number, number][],
): Product => ({
  id,
  name,
  description,
  mealTime,
  price: priceSteps[priceSteps.length - 1][0],
  active: true,
  createdAt: dayOffset(priceSteps[0][1]),
  priceHistory: history(priceSteps),
});

export const PRODUCTS: Product[] = [
  product(1, 'Overnight Oats & Berries', 'Breakfast', 'Rolled oats soaked in oat milk with mixed berries and chia.', [[3.95, -150], [4.5, -30]]),
  product(2, 'Spinach Omelette Wrap', 'Breakfast', 'Three-egg omelette with spinach and feta in a wholegrain wrap.', [[4.75, -150], [5.0, -45]]),
  product(3, 'Greek Yogurt Parfait', 'Breakfast', 'Layered yogurt, granola and honey.', [[4.25, -120]]),
  product(4, 'Protein Pancakes', 'Breakfast', 'Oat-and-whey pancakes with banana and peanut butter.', [[5.0, -150], [5.25, -60], [5.5, -14]]),
  product(5, 'Grilled Chicken & Quinoa Bowl', 'Lunch', 'Char-grilled chicken breast on herbed quinoa with roast veg.', [[7.95, -150], [8.5, -40]]),
  product(6, 'Falafel Mezze Box', 'Lunch', 'Baked falafel, hummus, tabbouleh and pickled slaw.', [[6.95, -150], [7.25, -25]]),
  product(7, 'Teriyaki Salmon Rice Bowl', 'Lunch', 'Glazed salmon fillet on sushi rice with edamame.', [[9.25, -150], [9.75, -35]]),
  product(8, 'Tofu Buddha Bowl', 'Lunch', 'Crispy tofu, brown rice, avocado and tahini dressing.', [[7.5, -120], [7.75, -20]]),
  product(9, 'Lentil & Veg Curry', 'Dinner', 'Slow-cooked red lentils with seasonal vegetables and basmati.', [[7.0, -150], [7.5, -50]]),
  product(10, 'Herb-Roasted Chicken Plate', 'Dinner', 'Roast chicken thigh, baby potatoes and greens.', [[8.75, -150], [9.25, -30]]),
  product(11, 'Veggie Pasta Primavera', 'Dinner', 'Wholewheat penne with spring vegetables and basil.', [[6.75, -120], [7.0, -15]]),
  product(12, 'Beef & Broccoli Stir-fry', 'Dinner', 'Lean beef strips, broccoli and jasmine rice.', [[9.0, -150], [9.5, -28]]),
];

const productById = new Map(PRODUCTS.map((p) => [p.id, p]));

// ---------------------------------------------------------------------------
// Plans — composed from products, with their own price history
// ---------------------------------------------------------------------------

const planProduct = (productId: number, quantityPerDay = 1) => {
  const p = productById.get(productId)!;
  return { productId, productName: p.name, mealTime: p.mealTime, quantityPerDay };
};

const planHistory = (steps: [number, number][]): Plan['priceHistory'] =>
  steps.map(([price, fromOffset], index) => ({
    id: ++priceRowId,
    price,
    effectiveFrom: dayOffset(fromOffset),
    effectiveTo: index < steps.length - 1 ? dayOffset(steps[index + 1][1]) : null,
  }));

export const PLANS: Plan[] = [
  {
    id: 1,
    name: 'Lite Veg Week',
    description: 'A light vegetarian day: breakfast, lunch and dinner, five days a week.',
    category: 'Vegetarian',
    type: 'Weekly',
    pricePerWeek: 39.99,
    published: true,
    createdAt: dayOffset(-140),
    planProducts: [planProduct(1), planProduct(6), planProduct(9), planProduct(11)],
    priceHistory: planHistory([[34.99, -140], [37.99, -60], [39.99, -12]]),
  },
  {
    id: 2,
    name: 'Protein Pro',
    description: 'High-protein meals for training days — built around lean meat and fish.',
    category: 'High Protein',
    type: 'Weekly',
    pricePerWeek: 59.99,
    published: true,
    createdAt: dayOffset(-130),
    planProducts: [planProduct(4), planProduct(5), planProduct(7), planProduct(12)],
    priceHistory: planHistory([[54.99, -130], [59.99, -40]]),
  },
  {
    id: 3,
    name: 'Family Dinner Box',
    description: 'Four-portion dinners delivered every evening — no cooking on weeknights.',
    category: 'Family',
    type: 'Weekly',
    pricePerWeek: 74.5,
    published: true,
    createdAt: dayOffset(-110),
    planProducts: [planProduct(10, 4), planProduct(11, 4), planProduct(12, 4)],
    priceHistory: planHistory([[69.5, -110], [74.5, -22]]),
  },
  {
    id: 4,
    name: 'Balanced Everyday',
    description: 'A balanced mix across all three meal times, billed monthly.',
    category: 'Balanced',
    type: 'Monthly',
    pricePerWeek: 47.25,
    published: true,
    createdAt: dayOffset(-95),
    planProducts: [planProduct(3), planProduct(5), planProduct(8), planProduct(9)],
    priceHistory: planHistory([[44.0, -95], [47.25, -18]]),
  },
  {
    id: 5,
    name: 'Green Starter',
    description: 'Draft two-meal vegetarian starter plan — not yet published.',
    category: 'Vegetarian',
    type: 'Weekly',
    pricePerWeek: 29.99,
    published: false,
    createdAt: dayOffset(-9),
    planProducts: [planProduct(8), planProduct(9)],
    priceHistory: planHistory([[29.99, -9]]),
  },
];

const planById = new Map(PLANS.map((p) => [p.id, p]));

// ---------------------------------------------------------------------------
// Delivery slots
// ---------------------------------------------------------------------------

export const DELIVERY_SLOTS: DeliverySlot[] = [
  { id: 1, name: 'Morning run', mealTime: 'Breakfast', startTime: '07:00', endTime: '09:00', active: true },
  { id: 2, name: 'Midday run', mealTime: 'Lunch', startTime: '12:00', endTime: '14:00', active: true },
  { id: 3, name: 'Evening run', mealTime: 'Dinner', startTime: '19:00', endTime: '21:00', active: true },
];

const slotById = new Map(DELIVERY_SLOTS.map((s) => [s.id, s]));

// ---------------------------------------------------------------------------
// Users — obviously-sample names, fictional addresses
// ---------------------------------------------------------------------------

let addressId = 0;
const address = (label: string, line1: string, city: string, zone: string, isDefault = true) => ({
  id: ++addressId,
  label,
  line1,
  city,
  zone,
  isDefault,
});

export const USERS: AppUser[] = [
  {
    id: 1,
    firstName: 'Demo',
    lastName: 'Admin',
    email: 'admin@mealplan.demo',
    phone: '+00 000 000 001',
    role: 'admin',
    active: true,
    createdAt: dayOffset(-160),
    addresses: [],
  },
  { id: 2, firstName: 'Alex', lastName: 'Sample', email: 'alex.sample@example.com', phone: '+00 000 000 002', role: 'customer', active: true, createdAt: dayOffset(-90), addresses: [address('Home', '12 Placeholder Street', 'Sampleville', 'North'), address('Office', '4 Mockup Avenue', 'Sampleville', 'Central', false)] },
  { id: 3, firstName: 'Bailey', lastName: 'Demoson', email: 'bailey.demoson@example.com', phone: '+00 000 000 003', role: 'customer', active: true, createdAt: dayOffset(-85), addresses: [address('Home', '87 Specimen Road', 'Testford', 'Central')] },
  { id: 4, firstName: 'Casey', lastName: 'Mockford', email: 'casey.mockford@example.com', phone: '+00 000 000 004', role: 'customer', active: true, createdAt: dayOffset(-77), addresses: [address('Home', '3 Example Lane', 'Sampleville', 'East')] },
  { id: 5, firstName: 'Devon', lastName: 'Testwell', email: 'devon.testwell@example.com', phone: '+00 000 000 005', role: 'customer', active: true, createdAt: dayOffset(-64), addresses: [address('Home', '55 Fictional Crescent', 'Mockham', 'South')] },
  { id: 6, firstName: 'Emerson', lastName: 'Fauxley', email: 'emerson.fauxley@example.com', phone: '+00 000 000 006', role: 'customer', active: true, createdAt: dayOffset(-50), addresses: [address('Home', '9 Dummy Drive', 'Testford', 'North')] },
  { id: 7, firstName: 'Farah', lastName: 'Sampleton', email: 'farah.sampleton@example.com', phone: '+00 000 000 007', role: 'customer', active: true, createdAt: dayOffset(-41), addresses: [address('Home', '21 Prototype Place', 'Mockham', 'Central')] },
  { id: 8, firstName: 'Gray', lastName: 'Demoyer', email: 'gray.demoyer@example.com', phone: '+00 000 000 008', role: 'customer', active: true, createdAt: dayOffset(-30), addresses: [address('Home', '68 Illustrative Way', 'Sampleville', 'South')] },
  { id: 9, firstName: 'Harper', lastName: 'Mocksley', email: 'harper.mocksley@example.com', phone: '+00 000 000 009', role: 'customer', active: false, createdAt: dayOffset(-120), addresses: [address('Home', '14 Obsolete Close', 'Testford', 'East')] },
];

const userById = new Map(USERS.map((u) => [u.id, u]));

// ---------------------------------------------------------------------------
// Orders — one delivery of a plan's meals for one slot on one date.
// Items are the plan's products whose meal time matches the slot.
// ---------------------------------------------------------------------------

const TAX_RATE = 0.05;

interface OrderSpec {
  day: number;
  planId: number;
  userId: number;
  slotId: number;
  status: OrderStatus;
  paymentMode: string;
  discountPct?: number;
  notes?: string;
}

const ORDER_SPECS: OrderSpec[] = [
  // Past fortnight — mostly delivered
  { day: -14, planId: 1, userId: 2, slotId: 2, status: 'Delivered', paymentMode: 'Card' },
  { day: -13, planId: 2, userId: 3, slotId: 2, status: 'Delivered', paymentMode: 'Wallet' },
  { day: -12, planId: 3, userId: 4, slotId: 3, status: 'Delivered', paymentMode: 'Card', discountPct: 10, notes: 'Loyalty discount applied.' },
  { day: -11, planId: 1, userId: 5, slotId: 1, status: 'Delivered', paymentMode: 'Cash on delivery' },
  { day: -11, planId: 4, userId: 6, slotId: 3, status: 'Delivered', paymentMode: 'Card' },
  { day: -10, planId: 2, userId: 7, slotId: 2, status: 'Delivered', paymentMode: 'Card' },
  { day: -9, planId: 3, userId: 8, slotId: 3, status: 'Delivered', paymentMode: 'Wallet' },
  { day: -9, planId: 1, userId: 3, slotId: 2, status: 'Cancelled', paymentMode: 'Card', notes: 'Customer away — cancelled before cut-off.' },
  { day: -8, planId: 4, userId: 2, slotId: 1, status: 'Delivered', paymentMode: 'Card' },
  { day: -7, planId: 2, userId: 5, slotId: 2, status: 'Delivered', paymentMode: 'Cash on delivery' },
  { day: -7, planId: 3, userId: 6, slotId: 3, status: 'Delivered', paymentMode: 'Card', discountPct: 5 },
  { day: -6, planId: 1, userId: 7, slotId: 1, status: 'Delivered', paymentMode: 'Wallet' },
  { day: -6, planId: 4, userId: 8, slotId: 2, status: 'Delivered', paymentMode: 'Card' },
  { day: -5, planId: 2, userId: 2, slotId: 2, status: 'Delivered', paymentMode: 'Card' },
  { day: -4, planId: 3, userId: 4, slotId: 3, status: 'Delivered', paymentMode: 'Cash on delivery' },
  { day: -3, planId: 1, userId: 6, slotId: 2, status: 'Delivered', paymentMode: 'Card' },
  { day: -3, planId: 2, userId: 3, slotId: 2, status: 'Delivered', paymentMode: 'Wallet', discountPct: 10 },
  { day: -2, planId: 4, userId: 5, slotId: 3, status: 'Delivered', paymentMode: 'Card' },
  { day: -2, planId: 3, userId: 8, slotId: 3, status: 'Delivered', paymentMode: 'Card' },
  { day: -1, planId: 1, userId: 2, slotId: 1, status: 'Delivered', paymentMode: 'Card' },
  { day: -1, planId: 2, userId: 7, slotId: 2, status: 'Out for delivery', paymentMode: 'Wallet' },
  // Today — the interesting day for the production report
  { day: 0, planId: 1, userId: 3, slotId: 1, status: 'Confirmed', paymentMode: 'Card' },
  { day: 0, planId: 2, userId: 5, slotId: 2, status: 'Confirmed', paymentMode: 'Card' },
  { day: 0, planId: 4, userId: 2, slotId: 2, status: 'Out for delivery', paymentMode: 'Wallet' },
  { day: 0, planId: 3, userId: 6, slotId: 3, status: 'Confirmed', paymentMode: 'Cash on delivery', discountPct: 10 },
  { day: 0, planId: 3, userId: 4, slotId: 3, status: 'Pending', paymentMode: 'Card' },
  // Upcoming
  { day: 1, planId: 1, userId: 7, slotId: 2, status: 'Confirmed', paymentMode: 'Card' },
  { day: 1, planId: 2, userId: 8, slotId: 2, status: 'Pending', paymentMode: 'Wallet' },
  { day: 2, planId: 4, userId: 3, slotId: 1, status: 'Pending', paymentMode: 'Card' },
  { day: 3, planId: 3, userId: 5, slotId: 3, status: 'Pending', paymentMode: 'Cash on delivery' },
];

function buildOrder(spec: OrderSpec, index: number): Order {
  const plan = planById.get(spec.planId)!;
  const slot = slotById.get(spec.slotId)!;
  const user = userById.get(spec.userId)!;

  const items: OrderItem[] = plan.planProducts
    .filter((pp) => pp.mealTime === slot.mealTime)
    .map((pp, itemIndex) => {
      const unitPrice = productById.get(pp.productId)!.price;
      return {
        id: index * 10 + itemIndex + 1,
        productId: pp.productId,
        productName: pp.productName,
        mealTime: pp.mealTime,
        quantity: pp.quantityPerDay,
        unitPrice,
        lineTotal: round2(unitPrice * pp.quantityPerDay),
      };
    });

  const subtotal = round2(items.reduce((sum, item) => sum + item.lineTotal, 0));
  const discountAmount = round2(subtotal * ((spec.discountPct ?? 0) / 100));
  const taxAmount = round2((subtotal - discountAmount) * TAX_RATE);
  const paid = spec.status === 'Delivered' || spec.paymentMode !== 'Cash on delivery';

  return {
    id: index + 1,
    orderNo: `MP-${String(1000 + index + 1)}`,
    userId: user.id,
    customerName: `${user.firstName} ${user.lastName}`,
    planId: plan.id,
    planName: plan.name,
    deliverySlotId: slot.id,
    deliverySlotName: slot.name,
    deliverySlotWindow: `${slot.startTime}–${slot.endTime}`,
    deliveryDate: dayOffset(spec.day),
    status: spec.status,
    paymentMode: spec.paymentMode,
    paymentStatus: spec.status === 'Cancelled' ? 'Refunded' : paid ? 'Paid' : 'Unpaid',
    subtotal,
    taxAmount,
    discountAmount,
    grandTotal: round2(subtotal - discountAmount + taxAmount),
    notes: spec.notes,
    createdAt: dayOffset(spec.day - 2),
    items,
  };
}

export const ORDERS: Order[] = ORDER_SPECS.map(buildOrder);
