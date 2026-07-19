// ═══════════════════════════════════════════════════════
// INPUT COMPONENT — Form input with floating label & validation
// ═══════════════════════════════════════════════════════

import { type InputHTMLAttributes, type ReactNode, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: ReactNode;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  icon,
  helperText,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-text-primary mb-1.5">
        {label}
        {props.required && <span className="text-danger ml-0.5">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          className={`
            w-full px-4 py-3 rounded-xl border bg-white text-text-primary
            placeholder:text-text-muted text-sm
            transition-all duration-200
            ${icon ? 'pl-10' : ''}
            ${error
              ? 'border-danger focus:ring-danger/20 focus:border-danger'
              : 'border-gray-200 focus:ring-primary/15 focus:border-primary'
            }
            focus:ring-[3px] focus:outline-none
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-xs text-danger font-medium">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1 text-xs text-text-muted">{helperText}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
