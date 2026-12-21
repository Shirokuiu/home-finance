import { ACCOUNT_TYPES } from 'src/shared/accounts/constants';
import { CreditCardFilled, CreditCardOutlined } from '@ant-design/icons';
import PiggyBankIcon from 'src/modules/AccountCard/components/PiggyBankIcon';
import { createCategoryCardMenuItems } from 'src/modules/CategoryCard/helpers';

export const ACCOUNT_CARD_VARIANTS = {
  DEBIT_CARD: { tone: 'green', badge: ACCOUNT_TYPES.DEBIT_CARD, Icon: CreditCardOutlined },
  CREDIT_CARD: { tone: 'blue', badge: ACCOUNT_TYPES.CREDIT_CARD, Icon: CreditCardFilled },
  SAVINGS_ACCOUNT: { tone: 'purple', badge: ACCOUNT_TYPES.SAVINGS_ACCOUNT, Icon: PiggyBankIcon },
} as const;
export const PERCENT_FORMATTER = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });

export const MENU_ITEMS = createCategoryCardMenuItems({})?.map(
  (item) => item && { ...item, disabled: item.key !== 'edit' },
);
