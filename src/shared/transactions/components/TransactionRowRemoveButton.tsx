import { AppButton } from 'src/shared/components/AppButton';
import SvgSpriteIcon from 'src/shared/components/SvgSpriteIcon/SvgSpriteIcon';
import { SvgSpriteIconId } from 'src/shared/components/SvgSpriteIcon/constants';

import type { TransactionRowRemoveButtonProps } from 'src/shared/transactions/types';

function TransactionRowRemoveButton({
  removed,
  disabled,
  onClick,
}: TransactionRowRemoveButtonProps) {
  return (
    <AppButton
      type="text"
      disabled={disabled}
      aria-label={removed ? 'Восстановить строку' : 'Удалить строку'}
      icon={<SvgSpriteIcon id={removed ? SvgSpriteIconId.Restore : SvgSpriteIconId.Trash} />}
      onClick={onClick}
    />
  );
}

export default TransactionRowRemoveButton;
