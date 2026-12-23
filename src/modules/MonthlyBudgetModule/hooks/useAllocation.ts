import { nanoid } from '@reduxjs/toolkit';
import { useState } from 'react';
import { useAppDispatch } from 'src/shared/hooks';
import { toKopecks } from 'src/shared/planning/helpers';
import type { Amounts } from 'src/shared/planning/types';
import { planningSlice } from 'src/store/slices/planningSlice/planningSlice';
import type { AllocationModalProps } from '../types/types';

export const useAllocation = ({ rows, period, free, onClose }: AllocationModalProps) => {
  const dispatch = useAppDispatch();
  const [excluded, setExcluded] = useState<string[]>([]);
  const [amounts, setAmounts] = useState<Amounts>(() =>
    Object.fromEntries(rows.map((row) => [row.key, Math.max(0, row.planned - row.funded)])),
  );
  const items = rows.map((row) => ({
    ...row,
    amount: amounts[row.key],
    included: !excluded.includes(row.key),
    remaining: Math.max(0, row.planned - row.funded),
  }));
  const selected = items.filter((item) => item.included && item.amount > 0);
  const total = selected.reduce((sum, row) => sum + row.amount, 0);
  const change = ({ key, value }: { key: string; value: number | null }) =>
    setAmounts((prev) => ({ ...prev, [key]: toKopecks(value ?? 0) }));
  const toggle = (key: string) =>
    setExcluded((prev) => (prev.includes(key) ? prev.filter((id) => id !== key) : [...prev, key]));
  const confirm = () => {
    const valid = Number.isSafeInteger(total) && total > 0 && total <= free;
    if (!valid) return;
    dispatch(
      planningSlice.actions.allocated(
        selected.map((item) => ({
          id: nanoid(),
          period,
          categoryId: item.key,
          amount: item.amount,
        })),
      ),
    );
    onClose();
  };
  return { items, total, change, toggle, confirm };
};
