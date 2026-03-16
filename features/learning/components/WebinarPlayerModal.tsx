'use client';

import { useEffect } from 'react';
import Image from 'next/image';

interface WebinarPlayerModalProps {
  isOpen: boolean;
  title: string;
  thumbnail: string;
  onClose: () => void;
}

export function WebinarPlayerModal({ isOpen, title, thumbnail, onClose }: WebinarPlayerModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onEscape);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl rounded-lg border border-[#d9d9d9] bg-white p-4 md:p-5">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d5d5d5] bg-white text-[#1a1a1a] transition-colors hover:bg-[#f4f4f4]"
          aria-label="Close webinar modal"
        >
          <Image src="/Icons/close.svg" alt="Close" width={20} height={20} />
        </button>

        <p className="mb-3 pr-9 text-[18px] font-semibold text-[#1a1a1a]">{title}</p>

        <div className="relative aspect-video overflow-hidden rounded-md border border-[#d8d8d8] bg-[#12131a]">
          <Image
            src={thumbnail}
            alt="Webinar live preview"
            fill
            className="object-cover opacity-85"
            sizes="(max-width: 1200px) 100vw, 960px"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />
          <div className="absolute left-4 top-4 rounded-sm bg-primary px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.04em] text-white">
            Live
          </div>
          <div className="absolute bottom-4 left-4 text-[13px] text-white/90">
            Streaming preview
          </div>
        </div>
      </div>
    </div>
  );
}
