import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  tone?: 'dark' | 'light';
}

export function SectionHeading({
  title,
  subtitle,
  align = 'left',
  className,
  titleClassName,
  subtitleClassName,
  tone = 'dark',
}: SectionHeadingProps) {
  const titleTone = tone === 'light' ? 'text-white' : 'text-[#1A1A1A]';
  const subtitleTone = tone === 'light' ? 'text-white/70' : 'text-[#6B6B6B]';
  const alignment = align === 'center' ? 'text-center' : 'text-left';

  return (
    <div className={cn('space-y-3', alignment, className)}>
      <h2
        className={cn(
          'text-3xl font-bold uppercase leading-tight md:text-5xl',
          titleTone,
          titleClassName
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            'mx-auto max-w-3xl text-sm leading-7 md:text-base',
            subtitleTone,
            subtitleClassName
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
