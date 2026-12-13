import { PlusOutlined } from '@ant-design/icons';
import { AppButton } from 'src/shared/components/AppButton';
import type { CategoriesAddProps } from 'src/pages/CategoriesPage/components/CategoriesAdd/types/types';

function CategoriesAdd({ onClick }: CategoriesAddProps) {
  return (
    <AppButton
      color="primary"
      icon={<PlusOutlined aria-hidden="true" />}
      size="large"
      onClick={onClick}
    >
      Добавить
    </AppButton>
  );
}

export default CategoriesAdd;
