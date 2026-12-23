import type { Account } from 'src/shared/accounts/types';
import type { Transfer, PlanningState } from '../types';
import { applyMovements } from './applyMovements';
import { getPaymentTotal } from './getPaymentTotal';
import { toKopecks } from './toKopecks';

export const validateTransfer = ({
  accounts,
  planning,
  transfer,
}: {
  accounts: Account[];
  planning: PlanningState;
  transfer: Transfer;
}) => {
  const { id, from, to, amountKopecks, obligationId } = transfer;
  const previous = planning.transfers.filter((item) => item.id === id);
  const restored = applyMovements({ accounts, transfers: previous, direction: -1 });
  const source = restored.find((item) => item.id === from);
  const target = restored.find((item) => item.id === to);
  if (!source || !target) return 'Выберите оба счёта';
  if (from === to) return 'Счета должны отличаться';
  if (source.type === 'CREDIT_CARD') return 'Переводы с кредитной карты недоступны';
  const valid = Number.isSafeInteger(amountKopecks) && amountKopecks > 0;
  if (!valid) return 'Введите положительную сумму';
  if (amountKopecks > toKopecks(source.balance)) return 'Недостаточно средств на счёте отправления';
  if (target.type === 'CREDIT_CARD' && amountKopecks > toKopecks(target.debt))
    return 'Сумма превышает задолженность по карте';
  if (obligationId) {
    const obligation = planning.obligations.find(
      (item) => item.id === obligationId && item.accountId === to && item.kind === 'card',
    );
    if (!obligation) return 'Выберите обязательство этой карты';
    const paid = getPaymentTotal({
      obligation,
      transfers: planning.transfers.filter((item) => item.id !== id),
    });
    if (amountKopecks + paid > Math.max(obligation.minimum, obligation.grace))
      return 'Сумма превышает остаток обязательства';
  }
  const updated = applyMovements({ accounts: restored, transfers: [transfer] });
  const invalid = updated.some(
    (item, index) =>
      item.type !== 'CREDIT_CARD' &&
      item.balance < 0 &&
      accounts[index].type !== 'CREDIT_CARD' &&
      item.balance < accounts[index].balance,
  );
  if (invalid) return 'Средства получателя уже израсходованы';
};
