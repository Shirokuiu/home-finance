import { useState } from 'react';
import { useAppDispatch, useAppSelector } from 'src/shared/hooks';
import { planningSlice } from 'src/store/slices/planningSlice/planningSlice';
import type { PaymentStatus } from 'src/shared/planning/types';

export const usePaymentCalendar = () => {
  const [editing, setEditing] = useState<string>();
  const [payment, setPayment] = useState<PaymentStatus>();
  const dispatch = useAppDispatch();
  const obligation = useAppSelector((state) =>
    state.planning.obligations.find((item) => item.id === editing),
  );
  const remove = (id: string) => dispatch(planningSlice.actions.obligationDeleted(id));
  const repay = (item: PaymentStatus) => {
    if (item.kind === 'loan') {
      setEditing(item.id);
      return;
    }
    setPayment(item);
  };
  return {
    editing,
    obligation,
    payment,
    remove,
    repay,
    edit: setEditing,
    create: () => setEditing('new'),
    close: () => {
      setEditing(undefined);
      setPayment(undefined);
    },
  };
};
