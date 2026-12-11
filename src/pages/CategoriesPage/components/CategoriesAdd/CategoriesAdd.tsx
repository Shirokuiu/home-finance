import { PlusOutlined } from '@ant-design/icons';
import { AppButton } from 'src/shared/components/AppButton';
import { useAppModal } from 'src/shared/components/AppModal';

function CategoriesAdd() {
  const { showModal } = useAppModal();

  return (
    <AppButton
      color="primary"
      icon={<PlusOutlined />}
      size="large"
      onClick={() => {
        showModal();
      }}
    >
      Добавить
    </AppButton>
  );
}

export default CategoriesAdd;
