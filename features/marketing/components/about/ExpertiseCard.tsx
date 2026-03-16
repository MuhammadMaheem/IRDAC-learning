interface ExpertiseCardProps {
  title: string;
}

export function ExpertiseCard({ title }: ExpertiseCardProps) {
  return (
    <article className="flex min-h-[210px] flex-col justify-center rounded-xl border border-border bg-white p-7 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
      <span
        className="mb-7 inline-flex h-12 w-12 rounded-full border border-neutral-500"
        aria-hidden="true"
      />
      <p className="max-w-[260px] text-[24px] font-medium leading-[1.2] text-neutral-900">
        {title}
      </p>
    </article>
  );
}
