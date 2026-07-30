import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Plan } from '../../models';

export const PlansActions = createActionGroup({
  source: 'Plans',
  events: {
    'Load': emptyProps(),
    'Load Success': props<{ plans: Plan[] }>(),
    'Load Failure': props<{ error: string }>(),
    'Create': props<{ plan: Omit<Plan, 'id' | 'createdAt' | 'priceHistory'> }>(),
    'Update': props<{ plan: Plan }>(),
    'Set Published': props<{ plan: Plan; published: boolean }>(),
    'Delete': props<{ id: number }>(),
    'Save Success': props<{ plan: Plan }>(),
    'Delete Success': props<{ id: number }>(),
    'Save Failure': props<{ error: string }>(),
  },
});
