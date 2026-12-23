import { Alert, Flex } from 'antd';
import { money } from 'src/shared/planning/helpers';
import type { CreditReserveModuleProps } from './types/types';

function CreditReserveModule({ reserve }: CreditReserveModuleProps) {
  const { own, debt, budget, future, free, deficit, reserved } = reserve;
  return (
    <section className="layout-panel planning-module__section">
      <h3 className="tp-reset tp-18-20-600">Резерв на погашение кредитных карт</h3>
      <Flex wrap justify="space-between" gap={12}>
        <span>
          Собственные средства <strong>{money(own)}</strong>
        </span>
        <span>
          Задолженность по картам <strong>{money(debt)}</strong>
        </span>
      </Flex>
      <div className="planning-module__bar" aria-hidden="true">
        <span style={{ flex: reserved }} />
        <span style={{ flex: budget + future }} />
        <span style={{ flex: free }} />
      </div>
      <Flex wrap gap={20}>
        <span className="planning-module__legend">
          Резерв на погашение <strong>{money(reserved)}</strong>
        </span>
        <span className="planning-module__legend">
          Бюджет категорий <strong>{money(budget)}</strong>
        </span>
        <span className="planning-module__legend">
          Нераспределённые средства <strong>{money(free)}</strong>
        </span>
      </Flex>
      {future > 0 && (
        <small>Пополнения будущих месяцев — {money(future)}. Эти деньги уже распределены.</small>
      )}
      {reserved > debt && (
        <small>В резерв включены платежи по кредитам на {money(reserved - debt)}.</small>
      )}
      {deficit > 0 && (
        <Alert type="warning" showIcon title={`Дефицит средств: ${money(deficit)}`} />
      )}
    </section>
  );
}
export default CreditReserveModule;
