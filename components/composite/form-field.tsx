import { cn } from '@/lib/utils';

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  className?: string;
  children: React.ReactNode;
}

export function FormField({
  label,
  required,
  error,
  helperText,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn('space-y-2', className)}>
      <label className="block text-sm font-medium text-neutral-900">
        {label}
        {required ? <span className="ml-0.5 text-[#e8442c]">*</span> : null}
      </label>
      {children}
      {error ? <p className="text-xs text-[#e8442c]">{error}</p> : null}
      {!error && helperText ? <p className="text-xs text-neutral-500">{helperText}</p> : null}
    </div>
  );
}
