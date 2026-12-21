import { nanoid } from '@reduxjs/toolkit';
import type { Account } from 'src/shared/accounts/types';
import type { AccountDraft } from '../types';

export const getAccount = ({
  draft,
  previous,
}: {
  draft: AccountDraft;
  previous?: Account;
}): Account => {
  const common = {
    id: previous?.id ?? nanoid(),
    name: draft.name.trim().replace(/\s+/g, ' '),
    description: draft.description?.trim() || undefined,
  };
  const {
    type,
    balance = 0,
    lastFour,
    creditLimit,
    debt = 0,
    ownFunds,
    grace,
    payment,
    rate,
    interest,
    accrual,
  } = draft;

  if (type === 'CREDIT_CARD') {
    if (creditLimit == null) throw new Error('Не указан кредитный лимит');
    return {
      ...common,
      type,
      lastFour,
      creditLimit,
      debt,
      ownFunds: ownFunds ?? 0,
      grace,
      payment,
    };
  }

  if (type === 'SAVINGS_ACCOUNT') {
    return { ...common, type, balance, rate: rate ?? undefined, interest: interest ?? 0, accrual };
  }

  const debit = previous?.type === 'DEBIT_CARD' ? previous : undefined;

  return {
    ...common,
    type,
    lastFour,
    balance,
    income: debit?.income ?? 0,
    expenses: debit?.expenses ?? 0,
  };
};
