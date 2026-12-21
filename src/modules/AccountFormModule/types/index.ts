import type { Account, CreditCardAccount, SavingsAccount } from 'src/shared/accounts/types';

export type AccountFormSession = { mode: 'create' } | { mode: 'edit'; account: Account };
export type AccountFormModuleProps = {
  session?: AccountFormSession;
  onClose: () => void;
  onSave: (account: Account) => void;
};
export type UseAccountFormProps = {
  session: AccountFormSession;
  onSave: AccountFormModuleProps['onSave'];
};
export type AccountFormProps = UseAccountFormProps & { formId: string };
export type AccountDraft = Pick<Account, 'type' | 'name' | 'description'> &
  Partial<
    Pick<
      CreditCardAccount,
      'lastFour' | 'creditLimit' | 'debt' | 'ownFunds' | 'grace' | 'payment'
    > &
      Pick<SavingsAccount, 'balance' | 'rate' | 'interest' | 'accrual'>
  >;
export type SettingsProps = { activeKeys: string[]; onChange: (keys: string[]) => void };
