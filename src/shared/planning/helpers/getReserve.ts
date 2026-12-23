import type { Account } from 'src/shared/accounts/types';
import type { MonthlyCategoryBudget, Reserve } from '../types';
import { toKopecks } from './toKopecks';

export const getReserve = ({
  accounts,
  rows,
  loans = 0,
  future = 0,
}: {
  accounts: Account[];
  rows: MonthlyCategoryBudget[];
  loans?: number;
  future?: number;
}): Reserve => {
  let own = 0;
  let debt = 0;
  for (const account of accounts) {
    if (account.type === 'CREDIT_CARD') {
      debt += toKopecks(account.debt);
    } else {
      own += toKopecks(account.balance);
    }
  }
  // Расход уже уменьшил собственные средства либо увеличил долг.
  // Перерасход учитываем в общем остатке, но он не может создавать деньги.
  const budget = Math.max(
    0,
    rows.reduce((sum, row) => sum + row.available, 0),
  );
  const reserved = debt + loans;
  const rest = own - reserved - budget - future;
  return {
    own,
    debt,
    future,
    budget,
    reserved,
    free: Math.max(0, rest),
    deficit: Math.max(0, -rest),
  };
};
