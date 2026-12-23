import { nanoid } from '@reduxjs/toolkit';
import { Form } from 'antd';
import dayjs from 'dayjs';
import { useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'src/shared/hooks';
import {
  getPaymentTotal,
  money,
  toKopecks,
  toRubles,
  validateTransfer,
} from 'src/shared/planning/helpers';
import { getTransactionAccountOptions } from 'src/shared/transactions/helpers';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import { selectAccounts, selectAccountOptions } from 'src/store/slices/accountsSlice/selectors';
import { planningSlice } from 'src/store/slices/planningSlice/planningSlice';
import type { TransferDraft, TransferFormProps } from '../types';

export const useTransfer = ({ transfer, payment, onClose, beforeSave }: TransferFormProps) => {
  const saving = useRef(false);
  const [form] = Form.useForm<TransferDraft>();
  const [error, setError] = useState('');
  const dispatch = useAppDispatch();
  const accounts = useAppSelector(selectAccounts);
  const options = useAppSelector(selectAccountOptions);
  const planning = useAppSelector((state) => state.planning);
  const initial = {
    from: transfer?.from,
    to: transfer?.to ?? payment?.accountId,
    amount: transfer ? toRubles(transfer.amountKopecks) : undefined,
    description: transfer?.description,
    date: dayjs(transfer?.date),
    obligationId: transfer?.obligationId ?? payment?.id,
  };
  if (payment) initial.amount = toRubles(payment.remaining);
  const to = Form.useWatch('to', form) ?? initial.to;
  const credit = accounts.find((item) => item.id === to)?.type === 'CREDIT_CARD';
  const sources = getTransactionAccountOptions(
    options.filter((item) => item.type !== 'CREDIT_CARD'),
  );
  const targets = getTransactionAccountOptions(options);
  const obligations = planning.obligations.flatMap((item) => {
    if (item.accountId !== to || item.kind !== 'card') return [];
    const paid = getPaymentTotal({
      obligation: item,
      transfers: planning.transfers.filter((entry) => entry.id !== transfer?.id),
    });
    const rest = Math.max(item.minimum, item.grace) - paid;
    return rest > 0
      ? [
          {
            value: item.id,
            label: `${dayjs(item.dueDate ?? item.graceDate).format(TRANSACTION_DATES.Display)} · ${money(rest)}`,
          },
        ]
      : [];
  });
  const submit = async (draft: TransferDraft) => {
    const value = {
      id: transfer?.id ?? nanoid(),
      from: draft.from,
      to: draft.to,
      amountKopecks: toKopecks(draft.amount),
      description: draft.description?.trim(),
      date: draft.date.format(TRANSACTION_DATES.Storage),
      obligationId: credit ? draft.obligationId : undefined,
    };
    const issue = validateTransfer({ transfer: value, accounts, planning });
    if (issue) {
      setError(issue);
      return;
    }
    if (saving.current) return;
    saving.current = true;
    const allowed = beforeSave ? await beforeSave() : true;
    if (!allowed) {
      saving.current = false;
      return;
    }
    dispatch(planningSlice.actions.transferSaved(value));
    onClose();
  };
  return { form, initial, credit, sources, targets, obligations, submit, error, setError };
};
