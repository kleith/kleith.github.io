import { useId, type ReactNode } from "react";

import { TooltipContainer, TooltipContent, TooltipTrigger } from "./Tooltip.styles";

type TooltipProps = {
  children: ReactNode;
  content: ReactNode;
};

export function Tooltip({ children, content }: TooltipProps) {
  const tooltipId = useId();

  return (
    <TooltipContainer>
      <TooltipTrigger tabIndex={0} aria-describedby={tooltipId}>
        {children}
      </TooltipTrigger>
      <TooltipContent id={tooltipId} role='tooltip'>
        {content}
      </TooltipContent>
    </TooltipContainer>
  );
}
