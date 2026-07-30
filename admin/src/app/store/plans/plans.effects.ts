import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, concatMap, map, switchMap } from 'rxjs/operators';
import { PlansService } from '../../services/plans.service';
import { PlansActions } from './plans.actions';

export const loadPlans = createEffect(
  (actions$ = inject(Actions), plansService = inject(PlansService)) =>
    actions$.pipe(
      ofType(PlansActions.load),
      switchMap(() =>
        plansService.getAll().pipe(
          map((plans) => PlansActions.loadSuccess({ plans })),
          catchError((error: Error) => of(PlansActions.loadFailure({ error: error.message }))),
        ),
      ),
    ),
  { functional: true },
);

export const createPlan = createEffect(
  (actions$ = inject(Actions), plansService = inject(PlansService)) =>
    actions$.pipe(
      ofType(PlansActions.create),
      concatMap(({ plan }) =>
        plansService.create(plan).pipe(
          map((saved) => PlansActions.saveSuccess({ plan: saved })),
          catchError((error: Error) => of(PlansActions.saveFailure({ error: error.message }))),
        ),
      ),
    ),
  { functional: true },
);

export const updatePlan = createEffect(
  (actions$ = inject(Actions), plansService = inject(PlansService)) =>
    actions$.pipe(
      ofType(PlansActions.update),
      concatMap(({ plan }) =>
        plansService.update(plan).pipe(
          map((saved) => PlansActions.saveSuccess({ plan: saved })),
          catchError((error: Error) => of(PlansActions.saveFailure({ error: error.message }))),
        ),
      ),
    ),
  { functional: true },
);

export const setPlanPublished = createEffect(
  (actions$ = inject(Actions), plansService = inject(PlansService)) =>
    actions$.pipe(
      ofType(PlansActions.setPublished),
      concatMap(({ plan, published }) =>
        plansService.setPublished(plan, published).pipe(
          map((saved) => PlansActions.saveSuccess({ plan: saved })),
          catchError((error: Error) => of(PlansActions.saveFailure({ error: error.message }))),
        ),
      ),
    ),
  { functional: true },
);

export const deletePlan = createEffect(
  (actions$ = inject(Actions), plansService = inject(PlansService)) =>
    actions$.pipe(
      ofType(PlansActions.delete),
      concatMap(({ id }) =>
        plansService.delete(id).pipe(
          map(() => PlansActions.deleteSuccess({ id })),
          catchError((error: Error) => of(PlansActions.saveFailure({ error: error.message }))),
        ),
      ),
    ),
  { functional: true },
);
