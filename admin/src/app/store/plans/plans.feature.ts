import { createFeature, createReducer, on } from '@ngrx/store';
import { Plan } from '../../models';
import { PlansActions } from './plans.actions';

export interface PlansState {
  plans: Plan[];
  loading: boolean;
  loaded: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: PlansState = {
  plans: [],
  loading: false,
  loaded: false,
  saving: false,
  error: null,
};

export const plansFeature = createFeature({
  name: 'plans',
  reducer: createReducer(
    initialState,
    on(PlansActions.load, (state): PlansState => ({ ...state, loading: true, error: null })),
    on(PlansActions.loadSuccess, (state, { plans }): PlansState => ({ ...state, plans, loading: false, loaded: true })),
    on(PlansActions.loadFailure, (state, { error }): PlansState => ({ ...state, loading: false, error })),
    on(PlansActions.create, PlansActions.update, PlansActions.setPublished, (state): PlansState => ({ ...state, saving: true })),
    on(PlansActions.saveSuccess, (state, { plan }): PlansState => {
      const exists = state.plans.some((existing) => existing.id === plan.id);
      return {
        ...state,
        saving: false,
        plans: exists ? state.plans.map((existing) => (existing.id === plan.id ? plan : existing)) : [...state.plans, plan],
      };
    }),
    on(PlansActions.deleteSuccess, (state, { id }): PlansState => ({
      ...state,
      plans: state.plans.filter((plan) => plan.id !== id),
    })),
    on(PlansActions.saveFailure, (state, { error }): PlansState => ({ ...state, saving: false, error })),
  ),
});
