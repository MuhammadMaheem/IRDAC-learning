import { cn } from '@/lib/utils';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
}

export function Checkbox({ className, label, id, checked, ...props }: CheckboxProps) {
  const inputId = id ?? `checkbox-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <label
      htmlFor={inputId}
      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm text-neutral-500"
    >
      <span
        className={cn(
          'relative flex h-[16px] w-[16px] items-center justify-center rounded-[2px] border border-[#f07a6b] bg-white',
          checked && 'bg-[#f07a6b]'
        )}
      >
        <input id={inputId} type="checkbox" checked={checked} className="sr-only" {...props} />
        {checked ? <span className="h-[7px] w-[7px] rounded-[1px] bg-white" /> : null}
      </span>
      <span>{label}</span>
    </label>
  );
}
