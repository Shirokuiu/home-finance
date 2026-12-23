import { nanoid } from '@reduxjs/toolkit';
import { Form } from 'antd';
import dayjs from 'dayjs';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from 'src/shared/hooks';
import { getPaymentTotal, toKopecks, toRubles } from 'src/shared/planning/helpers';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import { selectAccountOptions } from 'src/store/slices/accountsSlice/selectors';
import { planningSlice } from 'src/store/slices/planningSlice/planningSlice';
import type { ObligationDraft, ObligationFormProps } from '../types/types';

export const useObligationForm = ({ period, obligation, onClose }: ObligationFormProps) => {
  const dispatch = useAppDispatch();
  const accounts = useAppSelector(selectAccountOptions);
  const categories = useAppSelector((state) => state.categories);
  const transfers = useAppSelector((state) => state.planning.transfers);
  const [form] = Form.useForm<ObligationDraft>();
  const [error, setError] = useState('');
  const accountId = Form.useWatch('accountId', form) ?? obligation?.accountId;
  const loans = categories.flatMap(({ id, values }) =>
    values.type === 'CREDIT' ? [{ value: id, label: values.name }] : [],
  );
  const cards = accounts.filter((account) => account.type === 'CREDIT_CARD');
  const isLoan = loans.some((item) => item.value === accountId);
  const linked = obligation ? getPaymentTotal({ obligation, transfers }) - obligation.paid : 0;
  const options = [
    { label: 'Кредитные карты', options: cards },
    { label: 'Кредиты', options: loans },
  ].filter((item) => item.options.length);
  const initial: Partial<ObligationDraft> = obligation
    ? {
        accountId: obligation.accountId,
        minimum: toRubles(obligation.minimum),
        paid: toRubles(obligation.paid),
        grace: toRubles(obligation.grace),
        dueDate: obligation.dueDate ? dayjs(obligation.dueDate) : undefined,
        graceDate: obligation.graceDate ? dayjs(obligation.graceDate) : undefined,
      }
    : { dueDate: dayjs(period + '-01'), paid: 0 };
  const submit = (draft: ObligationDraft) => {
    const minimum = toKopecks(draft.minimum ?? 0);
    const loan = loans.some((item) => item.value === draft.accountId);
    const grace = loan ? 0 : toKopecks(draft.grace ?? 0);
    const paid = toKopecks(draft.paid ?? 0);
    if (!minimum && !grace) {
      setError('Укажите сумму обязательства');
      return;
    }
    if (minimum && !draft.dueDate) {
      setError('Укажите дату платежа');
      return;
    }
    if (grace && !draft.graceDate) {
      setError('Укажите дату окончания льготного периода');
      return;
    }
    if (paid + linked > Math.max(grace, minimum)) {
      setError('Внесённая сумма превышает обязательство');
      return;
    }
    dispatch(
      planningSlice.actions.obligationSaved({
        id: obligation?.id ?? nanoid(),
        accountId: draft.accountId,
        kind: loan ? 'loan' : 'card',
        minimum,
        grace,
        paid,
        dueDate: minimum ? draft.dueDate?.format(TRANSACTION_DATES.Storage) : undefined,
        graceDate: grace ? draft.graceDate?.format(TRANSACTION_DATES.Storage) : undefined,
      }),
    );
    onClose();
  };
  return { form, submit, initial, options, isLoan, linked, error };
};
