import { CopyOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import type { CategoryCardHeaderProps } from 'src/modules/CategoryCard/types/types';

export const createCategoryCardMenuItems = ({
  onEdit,
  onDuplicate,
  onDelete,
}: Pick<CategoryCardHeaderProps, 'onEdit' | 'onDuplicate' | 'onDelete'>): MenuProps['items'] => [
  { key: 'edit', label: 'Редактировать', icon: <EditOutlined />, onClick: onEdit },
  { key: 'duplicate', label: 'Дублировать', icon: <CopyOutlined />, onClick: onDuplicate },
  { key: 'delete', label: 'Удалить', icon: <DeleteOutlined />, danger: true, onClick: onDelete },
];
