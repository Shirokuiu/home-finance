import { nanoid } from '@reduxjs/toolkit';
import { useEffect, useState } from 'react';
import {
  createTransactionDraft,
  isTransactionDraftEmpty,
  validateTransactionDraft,
} from 'src/modules/CreateTransactionModal/helpers';
import type {
  BulkTransactionRow,
  BulkTransactionsTableProps,
  TransactionDraftValidation,
} from 'src/modules/CreateTransactionModal/types';
import type { EntryCategory } from 'src/shared/transactions/types';

export const useBulkTransactionDraft = ({
  today,
  categories,
}: {
  today: string;
  categories: readonly EntryCategory[];
}) => {
  const [rows, setRows] = useState<BulkTransactionRow[]>([]);
  const [accountId, setAccountId] = useState<string>();
  const [defaultDate, setDefaultDate] = useState(today);
  const [focusRow, setFocusRow] = useState<string>();
  const [showErrors, setShowErrors] = useState(false);

  // После добавления строки переводим фокус на уже отрисованный селект категории.
  useEffect(() => {
    if (focusRow) {
      document.getElementById(`bulk-category-${focusRow}`)?.focus();
    }
  }, [focusRow]);

  const firstRow = (date: string) => ({ key: nanoid(), ...createTransactionDraft(date) });
  const reset = (date: string) => {
    setRows([firstRow(date)]);
    setAccountId(undefined);
    setDefaultDate(date);
    setFocusRow(undefined);
    setShowErrors(false);
  };
  const addRow = () => {
    const row = firstRow(defaultDate);
    setRows((previous) => [...previous, row]);
    setFocusRow(row.key);
  };
  const onChange: BulkTransactionsTableProps['onChange'] = ({ key, changes }) =>
    setRows((previous) => previous.map((row) => (row.key === key ? { ...row, ...changes } : row)));
  const onRemove = (key: string) =>
    setRows((previous) => previous.filter((row) => row.key !== key));
  const applyDateToAll = () =>
    setRows((previous) => previous.map((row) => ({ ...row, date: defaultDate })));

  const validationByRow = new Map<string, TransactionDraftValidation>();
  for (const row of rows) {
    if (!isTransactionDraftEmpty(row)) {
      validationByRow.set(
        row.key,
        validateTransactionDraft({ draft: { ...row, accountId }, categories }),
      );
    }
  }

  const validations = [...validationByRow.values()];
  const ready = validations.flatMap(({ transaction }) => (transaction ? [transaction] : []));
  const rowErrors = new Map(
    showErrors ? [...validationByRow].map(([key, { errors }]) => [key, errors]) : [],
  );
  const invalidRows = validations.length !== ready.length;
  const hasAccountError = validations.some(({ errors }) => Boolean(errors.accountId));
  const accountError = showErrors && (!accountId || hasAccountError);
  const accountErrorMessage = !accountId ? 'Выберите счёт' : 'Проверьте счёт для строк с доходами';

  return {
    rows,
    accountId,
    setAccountId,
    defaultDate,
    setDefaultDate,
    reset,
    addRow,
    onChange,
    onRemove,
    applyDateToAll,
    ready,
    invalidRows,
    accountError,
    accountErrorMessage,
    rowErrors,
    showValidation: () => setShowErrors(true),
    canContinueRow: (key: string) => Boolean(validationByRow.get(key)?.transaction),
    dirty:
      validations.length > 0 ||
      Boolean(accountId) ||
      defaultDate !== today ||
      rows.some((row) => row.date !== today),
  };
};
