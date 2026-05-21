import { useId, type InputHTMLAttributes, type Ref } from 'react';
import { cn } from './utils';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  ref?: Ref<HTMLInputElement>;
  /** Visible label — always required for accessibility */
  label: string;
  /** Validation error message. Sets aria-invalid and role="alert" on the hint. */
  error?: string;
  /** Non-error helper text shown below the field */
  hint?: string;
  /** Applies success border/ring */
  isSuccess?: boolean;
}

export function Input({
  ref,
  label,
  error,
  hint,
  isSuccess = false,
  disabled,
  className,
  ...props
}: InputProps) {
  const id = useId();
  const hintId = error ?? hint ? `${id}-hint` : undefined;

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-text-primary"
      >
        {label}
      </label>

      <input
        ref={ref}
        id={id}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={hintId}
        className={cn(
          // Base layout & typography
          'w-full rounded-lg px-4 py-2 text-base text-text-primary',
          'placeholder:text-text-tertiary',
          // Transitions
          'transition-colors duration-200 motion-reduce:transition-none',
          // Focus
          'focus:outline-none focus:ring-2 focus:border-transparent',
          // State-driven border/ring/bg
          disabled
            ? 'border border-secondary-300 bg-secondary-100 text-text-tertiary cursor-not-allowed'
            : error
              ? 'border-2 border-error focus:ring-error'
              : isSuccess
                ? 'border-2 border-success focus:ring-success'
                : 'border border-secondary-300 focus:ring-primary-500',
          className,
        )}
        {...props}
      />

      {(error ?? hint) ? (
        <p
          id={hintId}
          role={error ? 'alert' : undefined}
          className={cn(
            'text-sm',
            error ? 'text-error' : 'text-text-secondary',
          )}
        >
          {error ?? hint}
        </p>
      ) : null}
    </div>
  );
}
