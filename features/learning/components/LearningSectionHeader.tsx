import Link from 'next/link';

interface LearningSectionHeaderProps {
  title: string;
  actionLabel?: string;
  isTextOnly?: boolean;
  actionHref?: string;
}

export function LearningSectionHeader({
  title,
  actionLabel,
  isTextOnly,
  actionHref,
}: LearningSectionHeaderProps) {
  return (
    <div className="mb-4">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 className="m-0 text-[34px] font-semibold tracking-[-0.02em] text-[#242731]">{title}</h2>
        {actionLabel ? (
          isTextOnly ? (
            <span className="text-[14px] font-semibold tracking-[0.04em] text-[#5f6065]">
              {actionLabel}
            </span>
          ) : actionHref ? (
            <Link
              href={actionHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border-0 bg-primary px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.04em] !text-white hover:bg-primary-dark"
            >
              <span className="text-[16px] font-normal leading-none">+</span>
              {actionLabel}
            </Link>
          ) : (
            <button
              type="button"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border-0 bg-primary px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.04em] !text-white hover:bg-primary-dark"
            >
              <span className="text-[16px] font-normal leading-none">+</span>
              {actionLabel}
            </button>
          )
        ) : null}
      </div>
      <div className="h-px w-full bg-[#d7d7d7]" />
    </div>
  );
}
