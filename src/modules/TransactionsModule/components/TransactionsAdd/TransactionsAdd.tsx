import { PlusOutlined } from '@ant-design/icons';
import { CreateTransactionModalModule } from 'src/modules/CreateTransactionModal';
import { useTransactionsAdd } from 'src/modules/TransactionsModule/hooks/useTransactionsAdd';
import { AppButton } from 'src/shared/components/AppButton';

function TransactionsAdd() {
  const { categories, form } = useTransactionsAdd();

  return (
    <>
      {form.messageHolder}
      {form.dialogHolder}
      <AppButton
        color="primary"
        icon={<PlusOutlined aria-hidden="true" />}
        size="large"
        onClick={form.openForm}
      >
        Добавить
      </AppButton>
      <CreateTransactionModalModule categories={categories} form={form} />
    </>
  );
}

export default TransactionsAdd;
