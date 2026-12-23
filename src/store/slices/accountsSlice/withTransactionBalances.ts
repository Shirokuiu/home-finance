import type { StoreReducer } from 'src/store/rootReducer';
import { applyMovements } from 'src/shared/planning/helpers';

export const withTransactionBalances =
  (reduce: StoreReducer): StoreReducer =>
  (state, action) => {
    const next = reduce(state, action);
    if (!state?.accounts || !state.transactions || next.transactions === state.transactions)
      return next;
    // При правке и удалении сначала отменяем прежнее движение, затем применяем новое.
    const before = new Map(state.transactions.map((entry) => [entry.id, entry]));
    const after = new Map(next.transactions.map((entry) => [entry.id, entry]));
    const undo = state.transactions.filter((entry) => after.get(entry.id) !== entry);
    const entries = next.transactions.filter((entry) => before.get(entry.id) !== entry);
    const restored = applyMovements({ accounts: state.accounts, entries: undo, direction: -1 });
    return { ...next, accounts: applyMovements({ accounts: restored, entries }) };
  };
