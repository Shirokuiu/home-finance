import SummaryCard from 'src/modules/SummaryModule/components/SummaryCard/SummaryCard';
import { SvgSpriteIconId } from 'src/shared/components/SvgSpriteIcon/constants';
import { money } from 'src/shared/planning/helpers';
import type { PlanningSummaryModuleProps } from './types/types';

function PlanningSummaryModule({ income, planned, upcoming, free }: PlanningSummaryModuleProps) {
  return (
    <section className="planning-module__summary">
      <SummaryCard
        iconId={SvgSpriteIconId.Wallet}
        title="Планируемые доходы"
        summary={money(income)}
      />
      <SummaryCard
        iconId={SvgSpriteIconId.ChartLine}
        title="Пополнение категорий"
        summary={money(planned)}
      />
      <SummaryCard
        iconId={SvgSpriteIconId.Calendar}
        title="Предстоящие платежи"
        summary={money(upcoming)}
      />
      <SummaryCard
        iconId={SvgSpriteIconId.PiggyBank}
        title="Нераспределённые средства"
        summary={money(free)}
      />
    </section>
  );
}
export default PlanningSummaryModule;
