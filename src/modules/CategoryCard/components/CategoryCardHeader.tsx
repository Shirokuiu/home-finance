import { EllipsisOutlined } from '@ant-design/icons';
import { Button, Dropdown } from 'antd';
import { CATEGORY_CARD_DEFAULT_ICONS } from 'src/modules/CategoryCard/constants';
import { createCategoryCardMenuItems } from 'src/modules/CategoryCard/helpers';
import type { CategoryCardHeaderProps } from 'src/modules/CategoryCard/types/types';

function CategoryCardHeader({
  name,
  type,
  badge,
  icon,
  onEdit,
  onDuplicate,
  onDelete,
}: CategoryCardHeaderProps) {
  const DefaultIcon = CATEGORY_CARD_DEFAULT_ICONS[type];
  const items = createCategoryCardMenuItems({ onEdit, onDuplicate, onDelete });

  return (
    <header className="category-card-module__header">
      <span className="category-card-module__icon" aria-hidden="true">
        {icon ?? <DefaultIcon />}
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
