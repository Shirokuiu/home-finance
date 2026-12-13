import CategoryCardHeader from 'src/modules/CategoryCard/components/CategoryCardHeader';
import CategoryCardProgress from 'src/modules/CategoryCard/components/CategoryCardProgress';
import CategoryCardStats from 'src/modules/CategoryCard/components/CategoryCardStats';
import { useCategoryCard } from 'src/modules/CategoryCard/hooks/useCategoryCard';
import type { CategoryCardModuleProps } from 'src/modules/CategoryCard/types/types';

import './CategoryCardModule.scss';

function CategoryCardModule({
  name,
  type,
  amount,
  targetAmount,
  transactionCount,
  nextPayment,
  incomePayments,
  icon,
  onEdit,
  onDuplicate,
  onDelete,
}: CategoryCardModuleProps) {
  const {
    isCredit,
    tone,
    badge,
    progressLabel,
    percent,
    progress,
    formattedAmount,
    formattedTarget,
    formattedAverage,
    formattedDebt,
    formattedTransactionCount,
  } = useCategoryCard({ type, amount, targetAmount, transactionCount });

  return (
    <article className="category-card-module" data-tone={tone}>
      <CategoryCardHeader
        name={name}
        type={type}
        badge={badge}
        icon={icon}
        onEdit={onEdit}
        onDuplicate={onDuplicate}
        onDelete={onDelete}
      />
      <CategoryCardProgress
        isCredit={isCredit}
        progressLabel={progressLabel}
        percent={percent}
        progress={progress}
        formattedAmount={formattedAmount}
        formattedTarget={formattedTarget}
      />
      <CategoryCardStats
        type={type}
        nextPayment={nextPayment}
        incomePayments={incomePayments}
        formattedAverage={formattedAverage}
        formattedDebt={formattedDebt}
        formattedTransactionCount={formattedTransactionCount}
      />
    </article>
  );
}

export default CategoryCardModule;
