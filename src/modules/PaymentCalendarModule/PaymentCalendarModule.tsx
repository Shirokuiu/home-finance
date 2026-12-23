import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Empty, Flex, Popconfirm, Progress, Tag } from 'antd';
import dayjs from 'dayjs';
import CreateTransferModal from 'src/modules/CreateTransferModal/CreateTransferModal';
import { AppButton } from 'src/shared/components/AppButton';
import { money } from 'src/shared/planning/helpers';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import ObligationForm from './components/ObligationForm';
import { usePaymentCalendar } from './hooks/usePaymentCalendar';
import type { PaymentCalendarModuleProps } from './types/types';

function PaymentCalendarModule({ period, payments }: PaymentCalendarModuleProps) {
  const { editing, obligation, payment, remove, repay, edit, create, close } = usePaymentCalendar();
  return (
    <section className="layout-panel planning-module__section">
      <Flex wrap gap={12} align="center" justify="space-between">
        <h3 className="tp-reset tp-18-20-600">Платёжный календарь</h3>
        <AppButton icon={<PlusOutlined />} onClick={create}>
          Добавить обязательство
        </AppButton>
      </Flex>
      {!payments.length && (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="Нет платежей за месяц и просроченных обязательств"
        />
      )}
      <div className="planning-module__calendar">
        {payments.map((item) => (
          <article className="planning-module__payment" key={item.id}>
            <Flex align="center" wrap justify="space-between">
              <strong>{item.name}</strong>
              <Flex>
                <AppButton
                  type="text"
                  icon={<EditOutlined />}
                  aria-label={`Редактировать обязательство: ${item.name}`}
                  onClick={() => edit(item.id)}
                />
                <Popconfirm
                  title="Удалить обязательство?"
                  description="Связанные переводы останутся в журнале."
                  onConfirm={() => remove(item.id)}
                  okText="Удалить"
                  cancelText="Отмена"
                >
                  <AppButton
                    type="text"
                    icon={<DeleteOutlined />}
                    aria-label={`Удалить обязательство: ${item.name}`}
                  />
                </Popconfirm>
              </Flex>
            </Flex>
            <div className="planning-module__line">
              {item.kind === 'card' ? 'Кредитная карта' : 'Кредит'}
              <Tag color={item.status === 'Просрочено' ? 'error' : 'blue'}>{item.status}</Tag>
            </div>
            {item.dueDate && (
              <div className="planning-module__line">
                <span>
                  {item.kind === 'card' ? 'Минимальный платёж' : 'Платёж'} ·{' '}
                  {dayjs(item.dueDate).format(TRANSACTION_DATES.Display)}
                </span>
                <strong>{money(item.minimum)}</strong>
              </div>
            )}
            {item.graceDate && (
              <div className="planning-module__line">
                <span>
                  Для сохранения льготы · {dayjs(item.graceDate).format(TRANSACTION_DATES.Display)}
                </span>
                <strong>{money(item.grace)}</strong>
              </div>
            )}
            <Progress
              percent={item.progress}
              status="normal"
              strokeColor="var(--category-card-credit-accent)"
              aria-label="Прогресс погашения"
            />
            {item.remaining > item.due && (
              <div className="planning-module__line">
                К оплате за период <strong>{money(item.due)}</strong>
              </div>
            )}
            <div className="planning-module__line">
              <span>Внесено {money(item.paid)}</span>
              <strong>Осталось {money(item.remaining)}</strong>
            </div>
            <AppButton disabled={!item.remaining} onClick={() => repay(item)}>
              {item.kind === 'card' ? 'Погасить' : 'Отметить оплату'}
            </AppButton>
          </article>
        ))}
      </div>
      {editing && <ObligationForm obligation={obligation} period={period} onClose={close} />}
      {payment && <CreateTransferModal payment={payment} onClose={close} />}
    </section>
  );
}
export default PaymentCalendarModule;
