import styled from "styled-components";

export const TooltipContainer = styled.span`
  display: inline-flex;
  flex-shrink: 0;
  position: relative;

  &:hover [role="tooltip"],
  &:focus-within [role="tooltip"] {
    opacity: 1;
    transform: translate(-50%, 0);
    visibility: visible;
  }
`;

export const TooltipTrigger = styled.span`
  display: inline-flex;

  &:focus-visible {
    border-radius: 6px;
    outline: 2px solid ${({ theme }) => theme.colors.blue[1]};
    outline-offset: 2px;
  }
`;

export const TooltipContent = styled.span`
  background-color: ${({ theme }) => theme.colors.blue[0]};
  border-radius: 6px;
  bottom: calc(100% + 6px);
  box-shadow: 0 2px 8px rgb(0 0 0 / 18%);
  color: ${({ theme }) => theme.colors.secondary[0]};
  font-size: 0.85rem;
  font-weight: 500;
  left: 50%;
  line-height: 1.4;
  opacity: 0;
  padding: 4px 8px;
  pointer-events: none;
  position: absolute;
  transform: translate(-50%, 4px);
  transition:
    opacity 120ms ease,
    transform 120ms ease,
    visibility 120ms ease;
  visibility: hidden;
  white-space: nowrap;
  z-index: 10;

  &::after {
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-top: 5px solid ${({ theme }) => theme.colors.blue[0]};
    bottom: -5px;
    content: "";
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
