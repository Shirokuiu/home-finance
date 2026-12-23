import { message } from 'antd';
import { useState } from 'react';
import { useAppDispatch } from 'src/shared/hooks';
import { planningSlice } from 'src/store/slices/planningSlice/planningSlice';
import { toKopecks } from 'src/shared/planning/helpers';
import type { MonthlyBudgetModuleProps } from '../types/types';

export const useMonthlyBudget = ({ rows, period, setDraft }: MonthlyBudgetModuleProps) => {
  const [open, setOpen] = useState(false);
  const [messages, holder] = message.useMessage();
  const dispatch = useAppDispatch();
  const calculate = () =>
    setDraft(Object.fromEntries(rows.map((row) => [row.key, row.recommended])));
  const change = ({ key, value }: { key: string; value: number | null }) =>
    setDraft((previous) => ({ ...previous, [key]: toKopecks(value ?? 0) }));
  const save = () => {
    const amounts = Object.fromEntries(rows.map((row) => [row.key, row.planned]));
    dispatch(planningSlice.actions.planSaved({ period, amounts }));
    void messages.success('План сохранён');
  };
  const totals = rows.reduce(
    (result, row) => ({
      carried: result.carried + row.carried,
      target: result.target + row.target,
      planned: result.planned + row.planned,
      funded: result.funded + row.funded,
      available: result.available + row.available,
    }),
    { carried: 0, target: 0, planned: 0, funded: 0, available: 0 },
  );
  return { open, setOpen, calculate, change, save, totals, holder };
};
