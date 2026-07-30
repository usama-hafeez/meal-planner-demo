import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { OrdersService } from '../../services/orders.service';
import { OrdersActions } from './orders.actions';

export const loadOrders = createEffect(
  (actions$ = inject(Actions), ordersService = inject(OrdersService)) =>
    actions$.pipe(
      ofType(OrdersActions.load),
      switchMap(() =>
        ordersService.getAll().pipe(
          map((orders) => OrdersActions.loadSuccess({ orders })),
          catchError((error: Error) => of(OrdersActions.loadFailure({ error: error.message }))),
        ),
      ),
    ),
  { functional: true },
);

export const setOrderStatus = createEffect(
  (actions$ = inject(Actions), ordersService = inject(OrdersService)) =>
    actions$.pipe(
      ofType(OrdersActions.setStatus),
      mergeMap(({ id, status }) =>
        ordersService.setStatus(id, status).pipe(
          map((order) => OrdersActions.setStatusSuccess({ order })),
          catchError((error: Error) => of(OrdersActions.setStatusFailure({ error: error.message }))),
        ),
      ),
    ),
  { functional: true },
);
