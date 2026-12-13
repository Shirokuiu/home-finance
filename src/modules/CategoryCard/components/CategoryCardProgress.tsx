import { Progress } from 'antd';
import { CATEGORY_CARD_PROGRESS_SIZE } from 'src/modules/CategoryCard/constants';
import type { CategoryCardProgressProps } from 'src/modules/CategoryCard/types/types';

function CategoryCardProgress({
  isCredit,
  progressLabel,
  percent,
  progress,
  formattedAmount,
  formattedTarget,
}: CategoryCardProgressProps) {
  return (
    <div className="category-card-module__details">
      <div className="category-card-module__amounts">
        {isCredit && <span>Погашено</span>}
        <strong>{formattedAmount}</strong>
        {formattedTarget !== undefined && <span>/ {formattedTarget}</span>}
      </div>
      {formattedTarget !== undefined && (
        <div className="category-card-module__progress">
          <Progress
            aria-label={progressLabel}
            percent={progress}
            showInfo={false}
            status="normal"
            strokeColor="var(--category-card-accent)"
            railColor="var(--category-card-track)"
            size={CATEGORY_CARD_PROGRESS_SIZE}
          />
          <strong>{percent}%</strong>
        </div>
      )}
    </div>
  );
}

export default CategoryCardProgress;
