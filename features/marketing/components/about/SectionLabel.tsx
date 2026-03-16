import { cn } from '@/lib/utils';

interface SectionLabelProps {
  label: string;
  centered?: boolean;
  withDivider?: boolean;
  tone?: 'primary' | 'light';
  className?: string;
}

export function SectionLabel({
  label,
  centered = false,
  withDivider = false,
  tone = 'primary',
  className,
}: SectionLabelProps) {
  return (
    <div className={cn('space-y-2', centered && 'text-center', className)}>
      <p
        className={cn(
          'text-[13px] font-medium uppercase tracking-wide',
          tone === 'primary' ? 'text-primary' : 'text-white'
        )}
      >
        {label}
      </p>
      {withDivider ? (
        <span
          className={cn(
            'block h-[2px] w-28',
            tone === 'primary' ? 'bg-primary' : 'bg-white',
            centered ? 'mx-auto' : 'mx-0'
          )}
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
