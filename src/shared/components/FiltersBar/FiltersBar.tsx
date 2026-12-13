import type { PropsWithCssClassName } from 'src/shared/types/shared';
import AppAutocomplete from 'src/shared/components/AppAutocomplete/AppAutocomplete';
import { Flex } from 'antd';
import { type PropsWithChildren } from 'react';

import './filters-bar.scss';

function FiltersBar({ className = '', children }: PropsWithCssClassName<PropsWithChildren>) {
  return (
    <div className={`filters-bar ${className}`.trim()}>
      <Flex align="center" gap="10px">
        <div className="filters-bar__autocomplete-wrap">
          <AppAutocomplete />
        </div>
        <Flex gap="10px" className="filters-bar__options">
          {children}
        </Flex>
      </Flex>
    </div>
  );
}

export default FiltersBar;
