import { forwardRef } from 'react';

import './Tooltip.css';

type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

interface TooltipProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string;
  position?: TooltipPosition;
  children: React.ReactNode;
}

const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  ({ text, position = 'top', children, className = '', ...rest }, ref) => {
    return (
      <div ref={ref} className={`tooltip-wrapper ${className}`} {...rest}>
        {children}
        <span className={`tooltip-bubble tooltip-${position}`}>{text}</span>
      </div>
    );
  },
);

Tooltip.displayName = 'Tooltip';

export default Tooltip;
