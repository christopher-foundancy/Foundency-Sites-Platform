import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from './utils';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  ref?: Ref<HTMLButtonElement>;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  children: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500',
  secondary:
    'bg-secondary-100 text-secondary-900 hover:bg-secondary-200 focus:ring-secondary-400',
  tertiary:
    'text-primary-500 hover:text-primary-600 hover:bg-primary-50 focus:ring-primary-500',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
};

export function Button({
  ref,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={cn(
        // Base
        'inline-flex items-center justify-center font-semibold rounded-lg',
        'transition-colors duration-200 motion-reduce:transition-none',
        // Focus ring (always present for keyboard nav)
        'focus:outline-none focus:ring-2 focus:ring-offset-2',
        // Size
        sizeStyles[size],
        // Variant or disabled state (mutually exclusive)
        isDisabled
          ? 'bg-secondary-200 text-secondary-400 cursor-not-allowed pointer-events-none'
          : variantStyles[variant],
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <>
          <svg
            className="me-2 h-4 w-4 animate-spin"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <span className="sr-only">Loading…</span>
          {children}
        </>
      ) : (
        children
      )}
    </button>
  );
}
