import type { Account } from 'src/shared/accounts/types';
import type { Transaction } from 'src/shared/transactions/types';
import type { Transfer } from '../types';
import { toKopecks } from './toKopecks';
import { toRubles } from './toRubles';

export const applyMovements = ({
  accounts,
  entries = [],
  transfers = [],
  direction = 1,
}: {
  accounts: Account[];
  entries?: Transaction[];
  transfers?: Transfer[];
  direction?: 1 | -1;
}) =>
  accounts.map((account): Account => {
    let delta = 0;
    let income = 0;
    let expenses = 0;
    for (const entry of entries) {
      if (entry.removed || entry.accountId !== account.id) continue;
      if (entry.type === 'INCOME') {
        income += entry.amountKopecks;
      } else {
        expenses += entry.amountKopecks;
      }
    }
    delta += income - expenses;
    for (const transfer of transfers) {
      if (transfer.from === account.id) delta -= transfer.amountKopecks;
      if (transfer.to === account.id) delta += transfer.amountKopecks;
    }
    if (!delta && !income && !expenses) return account;
    if (account.type === 'CREDIT_CARD')
      return { ...account, debt: toRubles(toKopecks(account.debt) - direction * delta) };
    const balance = toRubles(toKopecks(account.balance) + direction * delta);
    if (account.type === 'SAVINGS_ACCOUNT') return { ...account, balance };
    return {
      ...account,
      balance,
      income: toRubles(toKopecks(account.income) + direction * income),
      expenses: toRubles(toKopecks(account.expenses) + direction * expenses),
    };
  });
