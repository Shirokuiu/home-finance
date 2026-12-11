import { EllipsisOutlined } from '@ant-design/icons';
import { Button, Dropdown } from 'antd';
import { HomeIcon, WalletIcon } from 'src/assets/img';
import { createCategoryCardMenuItems } from 'src/modules/CategoryCard/helpers';
import type { CategoryCardHeaderProps } from 'src/modules/CategoryCard/types/types';
import { TransactionAmountType } from 'src/shared/constants';

function CategoryCardHeader({
  name,
  type,
  badge,
  icon,
  onEdit,
  onDuplicate,
  onDelete,
}: CategoryCardHeaderProps) {
  const items = createCategoryCardMenuItems({ onEdit, onDuplicate, onDelete });

  return (
    <header className="category-card-module__header">
      <span className="category-card-module__icon" aria-hidden="true">
        {icon ?? (type === TransactionAmountType.Expense ? <HomeIcon /> : <WalletIcon />)}
      </span>
      <div className="category-card-module__heading">
        <h3 className="category-card-module__title">{name}</h3>
        <span
          className={`category-card-module__badge category-card-module__badge--${type.toLowerCase()}`}
        >
          {badge}
        </span>
      </div>
      <Dropdown menu={{ items }} placement="bottomRight" trigger={['click']}>
        <Button
          className="category-card-module__menu-button"
          size="small"
          icon={<EllipsisOutlined />}
          aria-label={`Действия для категории «${name}»`}
          aria-haspopup="menu"
        />
      </Dropdown>
    </header>
  );
}

export default CategoryCardHeader;
