import type { StoreReducer } from 'src/store/rootReducer';
import { planningSlice } from './planningSlice';
import { applyMovements, validateTransfer, getPlanningOverview } from 'src/shared/planning/helpers';

export const withPlanning =
  (reduce: StoreReducer): StoreReducer =>
  (state, action) => {
    if (!state?.accounts || !state.transactions || !state.planning) return reduce(state, action);
    const { transferSaved, transferDeleted, allocated } = planningSlice.actions;
    const allocating = allocated.match(action);
    if (allocating && state.categories) {
      const period = action.payload[0]?.period;
      if (!period) return reduce(state, { type: 'planning/rejected' });
      const { rows, reserve } = getPlanningOverview({
        period,
        accounts: state.accounts,
        transactions: state.transactions,
        categories: state.categories,
        planning: state.planning,
        today: action.meta.today,
      });
      const ids = new Set(state.planning.allocations.map((item) => item.id));
      const valid = action.payload.every((item) => {
        const allowed =
          item.period === period &&
          item.amount > 0 &&
          Number.isSafeInteger(item.amount) &&
          !ids.has(item.id) &&
          rows.some((row) => row.key === item.categoryId);
        ids.add(item.id);
        return allowed;
      });
      const total = action.payload.reduce((sum, item) => sum + item.amount, 0);
      if (!valid || total > reserve.free) return reduce(state, { type: 'planning/rejected' });
    }
    const saving = transferSaved.match(action);
    const deleting = transferDeleted.match(action);
    if (saving || deleting) {
      const transfer = saving ? action.payload : undefined;
      const id = saving ? action.payload.id : action.payload;
      const previous = state.planning.transfers.filter((item) => item.id === id);
      const error =
        transfer &&
        validateTransfer({ accounts: state.accounts, planning: state.planning, transfer });
      if (error) return reduce(state, { type: 'planning/rejected' });
      const restored = applyMovements({
        accounts: state.accounts,
        transfers: previous,
        direction: -1,
      });
      const accounts = transfer
        ? applyMovements({ accounts: restored, transfers: [transfer] })
        : restored;
      return { ...reduce(state, action), accounts };
    }
    return reduce(state, action);
  };
