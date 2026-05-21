import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from './utils';

export type CardVariant = 'elevated' | 'flat' | 'ghost';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /**
   * Render as a different HTML element (e.g. article, section, li).
   * Defaults to div.
   */
  as?: ElementType;
  variant?: CardVariant;
  children: ReactNode;
}

const variantStyles: Record<CardVariant, string> = {
  // Border + drop shadow — default for service/team cards
  elevated: 'bg-white rounded-xl shadow-md border border-secondary-100',
  // Tinted background, border only — good for info panels
  flat: 'bg-secondary-50 rounded-xl border border-secondary-200',
  // No decoration; subtle hover fill — good for nav items or lists
  ghost:
    'rounded-xl hover:bg-secondary-50 transition-colors duration-200 motion-reduce:transition-none',
};

export function Card({
  as: Tag = 'div',
  variant = 'elevated',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Tag className={cn(variantStyles[variant], 'p-6', className)} {...props}>
      {children}
    </Tag>
  );
}
