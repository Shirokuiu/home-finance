import type { DisplayValueType } from '@rc-component/select/lib/interface';
import { useMemo } from 'react';

import './AppMultiSelectWithAllMaxTagPlaceholder.scss';

function AppCategorySelectMaxTagPlaceholder({
  omittedValues,
}: Readonly<{
  omittedValues: DisplayValueType[];
}>) {
  const omittedLabels = useMemo(
    () => omittedValues.map((option) => String(option.label ?? option.value ?? '')).join(', '),
    [omittedValues],
  );

  return (
    <span className="app-multi-select-with-all-max-tag-placeholder__option-omitted">
      <span className="app-multi-select-with-all-max-tag-placeholder__option-omitted-text">
        {omittedLabels}
      </span>
      {omittedValues.length > 1 ? (
        <span className="app-multi-select-with-all-max-tag-placeholder__option-omitted-count">
          +{omittedValues.length}
        </span>
      ) : null}
    </span>
  );
}

export default AppCategorySelectMaxTagPlaceholder;
