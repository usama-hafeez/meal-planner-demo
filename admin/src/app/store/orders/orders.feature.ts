import { createFeature, createReducer, createSelector, on } from '@ngrx/store';
import { Order } from '../../models';
import { OrdersActions } from './orders.actions';

export interface OrdersFilters {
  status: string | null;
  planId: number | null;
  dateFrom: string | null;
  dateTo: string | null;
}

export interface OrdersState {
  orders: Order[];
  loading: boolean;
  loaded: boolean;
  error: string | null;
  filters: OrdersFilters;
}

const initialState: OrdersState = {
  orders: [],
  loading: false,
  loaded: false,
  error: null,
  filters: { status: null, planId: null, dateFrom: null, dateTo: null },
};

export const ordersFeature = createFeature({
  name: 'orders',
  reducer: createReducer(
    initialState,
    on(OrdersActions.load, (state): OrdersState => ({ ...state, loading: true, error: null })),
    on(OrdersActions.loadSuccess, (state, { orders }): OrdersState => ({ ...state, orders, loading: false, loaded: true })),
    on(OrdersActions.loadFailure, (state, { error }): OrdersState => ({ ...state, loading: false, error })),
    on(OrdersActions.setStatusSuccess, (state, { order }): OrdersState => ({
      ...state,
      orders: state.orders.map((existing) => (existing.id === order.id ? order : existing)),
    })),
    on(OrdersActions.setStatusFailure, (state, { error }): OrdersState => ({ ...state, error })),
    on(OrdersActions.setFilters, (state, { status, planId, dateFrom, dateTo }): OrdersState => ({
      ...state,
      filters: { status, planId, dateFrom, dateTo },
    })),
  ),
  extraSelectors: ({ selectOrders, selectFilters }) => ({
    selectFilteredOrders: createSelector(selectOrders, selectFilters, (orders, filters) =>
      orders
        .filter((order) => !filters.status || order.status === filters.status)
        .filter((order) => !filters.planId || order.planId === filters.planId)
        .filter((order) => !filters.dateFrom || order.deliveryDate >= filters.dateFrom)
        .filter((order) => !filters.dateTo || order.deliveryDate <= filters.dateTo)
        .sort((a, b) => b.deliveryDate.localeCompare(a.deliveryDate) || b.id - a.id),
    ),
  }),
});
