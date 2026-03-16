import { cn } from '@/lib/utils';

interface FormSectionProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  cardClassName?: string;
}

export function FormSection({ title, children, className, cardClassName }: FormSectionProps) {
  return (
    <section className={cn('space-y-4', className)}>
      {title ? (
        <h2 className="text-[28px] font-bold uppercase leading-tight text-[#1a1a1a]">{title}</h2>
      ) : null}
      <div className={cn('rounded-lg border border-border bg-surface p-4 md:p-5', cardClassName)}>
        {children}
      </div>
    </section>
  );
}
