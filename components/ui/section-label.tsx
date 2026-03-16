import { cn } from '@/lib/utils';

interface SectionLabelProps {
  label: string;
  align?: 'left' | 'center';
  className?: string;
  tone?: 'default' | 'light';
}

export function SectionLabel({
  label,
  align = 'left',
  className,
  tone = 'default',
}: SectionLabelProps) {
  return (
    <p
      className={cn(
        'text-xs font-semibold uppercase tracking-[0.2em]',
        tone === 'default' ? 'text-[#E8341C]' : 'text-white/80',
        align === 'center' ? 'text-center' : 'text-left',
        className
      )}
    >
      {label}
    </p>
  );
}
