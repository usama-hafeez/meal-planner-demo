import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Order, OrderStatus } from '../../models';

export const OrdersActions = createActionGroup({
  source: 'Orders',
  events: {
    'Load': emptyProps(),
    'Load Success': props<{ orders: Order[] }>(),
    'Load Failure': props<{ error: string }>(),
    'Set Status': props<{ id: number; status: OrderStatus }>(),
    'Set Status Success': props<{ order: Order }>(),
    'Set Status Failure': props<{ error: string }>(),
    'Set Filters': props<{ status: string | null; planId: number | null; dateFrom: string | null; dateTo: string | null }>(),
  },
});
