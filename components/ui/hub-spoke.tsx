import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface HubSpokeNode {
  id: string;
  label: string;
  nodeClassName: string;
  lineClassName: string;
}

interface HubSpokeProps {
  nodes: HubSpokeNode[];
  centerLabel?: string;
  centerIconSrc?: string;
  className?: string;
}

export function HubSpoke({
  nodes,
  centerLabel = 'IRDAC',
  centerIconSrc = '/icons/irdac-mark.png',
  className,
}: HubSpokeProps) {
  return (
    <div className={cn('relative mx-auto h-115 w-full max-w-195', className)}>
      <div className="absolute left-1/2 top-1/2 h-90 w-90 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <div className="absolute left-1/2 top-1/2 h-62.5 w-62.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <div className="absolute left-1/2 top-1/2 h-32.5 w-32.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />

      {nodes.map((node) => (
        <div
          key={`${node.id}-line`}
          className={cn(
            'absolute left-1/2 top-1/2 h-px origin-left bg-white/20',
            node.lineClassName
          )}
        />
      ))}

      {nodes.map((node) => (
        <div key={node.id} className={cn('absolute left-1/2 top-1/2', node.nodeClassName)}>
          <div className="relative -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="mx-auto h-10 w-10 rounded-full border border-[#E8341C]/40 bg-[#1A1A1A] p-2">
              <Image
                src="/icons/irdac-mark.png"
                alt="Node icon"
                width={24}
                height={24}
                className="h-full w-full object-contain"
              />
            </div>
            <p className="mt-2 max-w-32.5 text-xs leading-4 text-[#FF6A57] sm:text-sm">
              {node.label}
            </p>
          </div>
        </div>
      ))}

      <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-[#E8341C]/60 bg-[#E8341C] text-center shadow-[0_10px_30px_rgba(232,52,28,0.35)]">
        <Image
          src={centerIconSrc}
          alt="IRDAC center icon"
          width={28}
          height={28}
          className="h-7 w-7 object-contain"
        />
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
          {centerLabel}
        </span>
      </div>
    </div>
  );
}
