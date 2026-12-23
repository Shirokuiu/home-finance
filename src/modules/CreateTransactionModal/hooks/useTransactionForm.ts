import { message, Modal } from 'antd';
import dayjs from 'dayjs';
import {
  TRANSACTION_COUNT_WORD,
  TRANSACTION_FORM_DEFAULT_MODE,
} from 'src/modules/CreateTransactionModal/constants';
import { useRef, useState, type KeyboardEvent } from 'react';
import {
  createTransactionDraft,
  validateTransactionDraft,
} from 'src/modules/CreateTransactionModal/helpers';
import { useBulkTransactionDraft } from 'src/modules/CreateTransactionModal/hooks/useBulkTransactionDraft';
import type {
  SingleTransactionDraft,
  TransactionAmountInputRef,
  TransactionFormMode,
  TransactionFormSessionProps,
} from 'src/modules/CreateTransactionModal/types';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import type { TransactionInput } from 'src/shared/transactions/types';

export const useTransactionForm = ({
  categories,
  accounts,
  onSave,
}: TransactionFormSessionProps) => {
  const localToday = dayjs().format(TRANSACTION_DATES.Storage);
  const [sessionDate, setSessionDate] = useState(localToday);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<TransactionFormMode>(TRANSACTION_FORM_DEFAULT_MODE);
  const [single, setSingle] = useState<SingleTransactionDraft>(() =>
    createTransactionDraft(localToday),
  );
  const [showSingleErrors, setShowSingleErrors] = useState(false);
  const [transferDirty, setTransferDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const baseline = useRef(single);
  const busy = useRef(false);
  const popupOpen = useRef(false);
  const suppressEscape = useRef(false);
  const amountRef = useRef<TransactionAmountInputRef>(null);
  const [notifications, messageHolder] = message.useMessage();
  const [dialogs, dialogHolder] = Modal.useModal();
  const bulk = useBulkTransactionDraft({ today: sessionDate, accounts, categories });
  const singleDirty = (Object.keys(single) as (keyof SingleTransactionDraft)[]).some(
    (field) => single[field] !== baseline.current[field],
  );
  const singleValidation = validateTransactionDraft({ draft: single, accounts, categories });

  const openForm = () => {
    const date = dayjs().format(TRANSACTION_DATES.Storage);
    const initial = createTransactionDraft(date);
    setTransferDirty(false);
    setSessionDate(date);
    setMode(TRANSACTION_FORM_DEFAULT_MODE);
    setSingle(initial);
    baseline.current = initial;
    setShowSingleErrors(false);
    bulk.reset(date);
    popupOpen.current = false;
    setOpen(true);
  };

  const selectMode = (next: TransactionFormMode) => {
    popupOpen.current = false;
    setMode(next);
  };
  const setPopupOpen = (next: boolean) => {
    popupOpen.current = next;
  };
  const changeSingle = (changes: Partial<SingleTransactionDraft>) =>
    setSingle((previous) => ({ ...previous, ...changes }));

  const confirmDiscard = (otherMode = false) =>
    dialogs.confirm({
      title: otherMode ? 'Сохранить текущий режим и закрыть?' : 'Закрыть без сохранения?',
      content: otherMode
        ? 'Черновик в другом режиме будет удалён.'
        : 'Несохранённые данные будут удалены.',
      okText: otherMode ? 'Сохранить и закрыть' : 'Закрыть',
      cancelText: 'Продолжить ввод',
      focusable: { autoFocusButton: 'cancel' },
    });

  const closeForm = async () => {
    if (busy.current || suppressEscape.current) {
      return;
    }

    if (!singleDirty && !bulk.dirty && !transferDirty) {
      setOpen(false);
      return;
    }

    busy.current = true;
    try {
      if (await confirmDiscard()) {
        setOpen(false);
      }
    } finally {
      busy.current = false;
    }
  };

  const save = async (keepOpen = false) => {
    if (busy.current) {
      return;
    }

    let transactions: readonly TransactionInput[];
    if (mode === 'single') {
      setShowSingleErrors(true);
      if (!singleValidation.transaction) {
        return;
      }

      transactions = [singleValidation.transaction];
    } else {
      bulk.showValidation();
      if (bulk.invalidRows) {
        return;
      }

      if (!bulk.ready.length) {
        void notifications.warning('Заполните хотя бы одну строку');
        return;
      }

      transactions = bulk.ready;
    }

    busy.current = true;
    setSaving(true);
    try {
      const otherDraftDirty = transferDirty || (mode === 'single' ? bulk.dirty : singleDirty);
      if (!keepOpen && otherDraftDirty && !(await confirmDiscard(true))) {
        return;
      }

      await onSave(transactions);
      if (mode === 'single') {
        void notifications.success('Транзакция сохранена');
      } else {
        const count = transactions.length;
        const word = TRANSACTION_COUNT_WORD[new Intl.PluralRules('ru-RU').select(count)];
        void notifications.success(`Успешно добавлено ${count} ${word}`);
      }

      if (keepOpen) {
        const next = { ...single, amount: '', description: '' };
        setSingle(next);
        baseline.current = next;
        setShowSingleErrors(false);
        amountRef.current?.focus();
      } else {
        setOpen(false);
        const initial = createTransactionDraft(localToday);
        setSingle(initial);
        baseline.current = initial;
        setShowSingleErrors(false);
        bulk.reset(localToday);
      }
    } catch {
      void notifications.error('Не удалось сохранить транзакции. Повторите попытку.');
    } finally {
      busy.current = false;
      setSaving(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const isPopupOpen = popupOpen.current || target.getAttribute('aria-expanded') === 'true';
    if (event.key === 'Escape' && isPopupOpen) {
      suppressEscape.current = true;
      queueMicrotask(() => {
        suppressEscape.current = false;
      });
      return;
    }

    if (event.key !== 'Enter' || event.repeat || event.nativeEvent.isComposing || isPopupOpen) {
      return;
    }

    if (event.ctrlKey || event.metaKey) {
      event.preventDefault();
      event.stopPropagation();
      void save();
      return;
    }

    const lastCell = target.closest('[data-transaction-last-cell]');
    const rowKey = lastCell?.closest('tr')?.getAttribute('data-row-key');
    if (mode === 'bulk' && rowKey && bulk.canContinueRow(rowKey)) {
      event.preventDefault();
      event.stopPropagation();
      bulk.addRow();
      return;
    }

    const singleField =
      target instanceof HTMLInputElement &&
      !target.readOnly &&
      target.type !== 'radio' &&
      !target.closest('.ant-select, .ant-picker');
    if (mode === 'single' && singleField) {
      event.preventDefault();
      event.stopPropagation();
      void save(true);
    }
  };

  const beforeTransfer = async () =>
    (!singleDirty && !bulk.dirty) || Boolean(await confirmDiscard(true));
  return {
    transferDirty,
    markTransferDirty: () => setTransferDirty(true),
    finishTransfer: () => setOpen(false),
    beforeTransfer,
    accounts,
    open,
    mode,
    openForm,
    closeForm,
    save,
    selectMode,
    saving,
    amountRef,
    single,
    changeSingle,
    singleErrors: showSingleErrors ? singleValidation.errors : {},
    bulk,
    setPopupOpen,
    handleKeyDown,
    messageHolder,
    dialogHolder,
  };
};
