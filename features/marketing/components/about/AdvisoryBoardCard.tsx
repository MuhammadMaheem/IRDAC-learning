import Image from 'next/image';

interface AdvisoryBoardCardProps {
  name: string;
  role: string;
  description: string;
}

const SOCIAL_ICONS = [
  { label: 'Facebook', src: '/Icons/FB.svg' },
  { label: 'X', src: '/Icons/X.svg' },
  { label: 'LinkedIn', src: '/Icons/Social icon.svg' },
] as const;

export function AdvisoryBoardCard({ name, role, description }: AdvisoryBoardCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-border bg-white shadow-[0_1px_0_rgba(0,0,0,0.03)]">
      <div className="aspect-square w-full bg-primary" aria-hidden="true" />

      <div className="space-y-2 p-5">
        <h3 className="text-[14px] font-bold uppercase tracking-wide text-neutral-900">{name}</h3>
        <p className="text-[12px] font-medium text-primary">{role}</p>
        <p className="line-clamp-2 text-[12px] leading-relaxed text-neutral-600">{description}</p>

        <div className="flex items-center gap-3 pt-2">
          {SOCIAL_ICONS.map((icon) => (
            <a
              key={icon.label}
              href="#"
              aria-label={`${name} ${icon.label}`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-neutral-400 transition-colors hover:border-primary"
            >
              <Image src={icon.src} alt={icon.label} width={12} height={12} className="h-3 w-3" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
