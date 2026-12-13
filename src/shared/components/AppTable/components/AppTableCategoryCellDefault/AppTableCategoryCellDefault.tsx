import CategoryIcon from 'src/shared/components/CategoryIcon/CategoryIcon';
import { Flex } from 'antd';
import type { AppTableCategoryCellDefaultProps } from 'src/shared/components/AppTable/types';

import './app-table-category-cell-default.scss';

function AppTableCategoryCellDefault({ children, icon }: AppTableCategoryCellDefaultProps) {
  return (
    <Flex align="center" className="app-table-category-cell-default">
      {icon !== null && (
        <CategoryIcon className="app-table-category-cell-default__icon" icon={icon} />
      )}
      {children}
    </Flex>
  );
}

export default AppTableCategoryCellDefault;
