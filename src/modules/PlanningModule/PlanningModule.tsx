import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { DatePicker, Flex } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import 'dayjs/locale/ru';
import { AppButton } from 'src/shared/components/AppButton';
import PlanningSummaryModule from 'src/modules/PlanningSummaryModule/PlanningSummaryModule';
import MonthlyBudgetModule from 'src/modules/MonthlyBudgetModule/MonthlyBudgetModule';
import PaymentCalendarModule from 'src/modules/PaymentCalendarModule/PaymentCalendarModule';
import CreditReserveModule from 'src/modules/CreditReserveModule/CreditReserveModule';
import { usePlanningModule } from './hooks/usePlanningModule';
import './PlanningModule.scss';

function PlanningModule() {
  const {
    month,
    period,
    changeMonth,
    rows,
    payments,
    reserve,
    income,
    planned,
    upcoming,
    setDraft,
  } = usePlanningModule();
  return (
    <div className="planning-module">
      <Flex align="center" justify="space-between" wrap gap={12}>
        <h2 className="tp-reset tp-18-20-600">Планирование</h2>
        <Flex gap={6}>
          <AppButton
            aria-label="Предыдущий месяц"
            icon={<LeftOutlined />}
            onClick={() => changeMonth(month.subtract(1, 'month'))}
          />
          <DatePicker
            aria-label="Финансовый период"
            locale={ruRU.DatePicker}
            picker="month"
            allowClear={false}
            value={month}
            format="MMMM YYYY"
            onChange={changeMonth}
          />
          <AppButton
            aria-label="Следующий месяц"
            icon={<RightOutlined />}
            onClick={() => changeMonth(month.add(1, 'month'))}
          />
        </Flex>
      </Flex>
      <PlanningSummaryModule
        income={income}
        planned={planned}
        upcoming={upcoming}
        free={reserve.free}
      />
      <MonthlyBudgetModule
        key={period}
        rows={rows}
        period={period}
        free={reserve.free}
        setDraft={setDraft}
      />
      <PaymentCalendarModule key={'calendar-' + period} payments={payments} period={period} />
      <CreditReserveModule reserve={reserve} />
    </div>
  );
}
export default PlanningModule;
