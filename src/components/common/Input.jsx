import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  { label, error, id, className = '', helperText, ...props },
  ref
) {
  const inputId = id || props.name;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={[
          'w-full bg-white border px-3.5 py-2.5 text-sm text-charcoal placeholder:text-grey/70 rounded-[2px]',
          'transition-colors focus:outline-none focus:border-charcoal',
          error ? 'border-red-600' : 'border-border',
          className,
        ].join(' ')}
        {...props}
      />
      {helperText && !error && <p className="text-xs text-grey">{helperText}</p>}
      {error && (
        <p id={`${inputId}-error`} className="text-xs text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
