import { FoodIcon } from 'src/assets/img';
import { Flex } from 'antd';
import type { ReactNode } from 'react';
import type { PropsWithCssClassName } from 'src/shared/types/shared';

import './category-icon.scss';

function CategoryIcon({
  className = '',
  icon = <FoodIcon width={20} height={20} />,
}: PropsWithCssClassName<{ icon?: ReactNode }>) {
  return (
    <Flex align="center" justify="center" className={`category-icon ${className}`.trim()}>
      {icon}
    </Flex>
  );
}

export default CategoryIcon;
