import { Flex, InputNumber, Table } from 'antd';
import { ReceiptIcon } from 'src/assets/img';
import { AppTable } from 'src/shared/components/AppTable';
import { AppButton } from 'src/shared/components/AppButton';
import { STRATEGIES } from 'src/shared/planning/constants';
import { money, toRubles } from 'src/shared/planning/helpers';
import type { MonthlyCategoryBudget } from 'src/shared/planning/types';
import type { MonthlyBudgetModuleProps } from './types/types';
import AllocationModal from './components/AllocationModal';
import { BUDGET_ICONS } from './constants';
import { useMonthlyBudget } from './hooks/useMonthlyBudget';

function MonthlyBudgetModule(props: MonthlyBudgetModuleProps) {
  const { period, rows, free } = props;
  const { open, setOpen, calculate, change, save, totals, holder } = useMonthlyBudget(props);
  return (
    <section className="layout-panel planning-module__section">
      {holder}
      <Flex wrap align="center" justify="space-between" gap={12}>
        <h3 className="tp-reset tp-18-20-600">Бюджет месяца</h3>
        <Flex wrap gap={8}>
          <AppButton disabled={!rows.length} onClick={calculate}>
            Рассчитать пополнения
          </AppButton>
          <AppButton disabled={!rows.length} onClick={save}>
            Сохранить план
          </AppButton>
          <AppButton color="primary" disabled={!rows.length} onClick={() => setOpen(true)}>
            Пополнить категории
          </AppButton>
        </Flex>
      </Flex>
      <AppTable<MonthlyCategoryBudget>
        editable={false}
        dataSource={rows}
        scroll={{ x: 1040 }}
        locale={{ emptyText: 'Включите ежемесячное планирование в настройках расходных категорий' }}
        columns={[
          {
            key: 'name',
            title: 'Категория',
            render: (_, row) => {
              const Icon = BUDGET_ICONS.get(row.key) ?? ReceiptIcon;
              return (
                <Flex gap={8} align="center">
                  <Icon width={20} height={20} />
                  {row.name}
                </Flex>
              );
            },
          },
          {
            key: 'strategy',
            title: 'Стратегия пополнения',
            width: 165,
            render: (_, row) => STRATEGIES[row.strategy],
          },
          {
            key: 'carried',
            title: 'Остаток прошлого месяца',
            align: 'right',
            render: (_, row) => money(row.carried),
          },
          {
            key: 'target',
            title: 'Плановая сумма',
            align: 'right',
            render: (_, row) => (row.strategy === 'manual' ? '—' : money(row.target)),
          },
          {
            key: 'planned',
            title: 'К пополнению',
            align: 'right',
            render: (_, row) => (
              <InputNumber
                style={{ width: 120 }}
                aria-label={`К пополнению: ${row.name}`}
                min={0}
                precision={2}
                decimalSeparator=","
                placeholder="0,00"
                value={toRubles(row.planned)}
                onChange={(value) => change({ key: row.key, value })}
              />
            ),
          },
          {
            key: 'funded',
            title: 'Пополнено',
            align: 'right',
            render: (_, row) => money(row.funded),
          },
          {
            key: 'available',
            title: 'Доступный бюджет',
            align: 'right',
            render: (_, row) => (
              <strong title={`Расходы месяца: ${money(row.spent)}`}>{money(row.available)}</strong>
            ),
          },
        ]}
        summary={() => (
          <Table.Summary.Row>
            <Table.Summary.Cell index={0} colSpan={2}>
              <strong>Итого</strong>
            </Table.Summary.Cell>
            {Object.entries(totals).map(([key, value], i) => (
              <Table.Summary.Cell key={key} index={i + 2} align="right">
                <strong>{money(value)}</strong>
              </Table.Summary.Cell>
            ))}
          </Table.Summary.Row>
        )}
      />
      {open && (
        <AllocationModal rows={rows} period={period} free={free} onClose={() => setOpen(false)} />
      )}
    </section>
  );
}
export default MonthlyBudgetModule;
