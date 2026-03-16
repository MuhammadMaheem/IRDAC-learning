import Image from 'next/image';
import Link from 'next/link';
import { FOOTER_LINKS, FOOTER_OTHER_PAGES } from '@/features/marketing/constants/home.constants';

const SOCIAL_ICONS = [
  { label: 'Facebook', src: '/icons/facebook.svg' },
  { label: 'Instagram', src: '/icons/instagram.svg' },
  { label: 'X', src: '/icons/x.svg' },
] as const;

export function PublicFooter() {
  return (
    <footer className="w-full bg-[#090909] text-white">
      <div className="mx-auto grid w-full max-w-300 gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_0.85fr_0.9fr] lg:px-8">
        <div className="space-y-5">
          <Image
            src="/icons/irdac-logo.png"
            alt="IRDAC Learning"
            width={120}
            height={38}
            className="h-10 w-auto"
          />
          <p className="max-w-xs text-[13px] leading-relaxed text-neutral-300">
            IRDAC Learning bridges research, learning, and advisory practice to empower institutions
            and shape better policy.
          </p>
          <div className="flex items-center gap-3">
            {SOCIAL_ICONS.map((icon) => (
              <a
                key={icon.label}
                href="#"
                aria-label={`IRDAC Learning ${icon.label}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/35 transition-colors hover:border-white"
              >
                <Image src={icon.src} alt={icon.label} width={16} height={16} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-[12px] font-semibold uppercase tracking-wide text-white">Links</h3>
          <ul className="space-y-2 text-[13px] text-neutral-300">
            {FOOTER_LINKS.map((item) => (
              <li key={item}>
                <Link href="#" className="text-neutral-300 transition-colors hover:text-white">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-[12px] font-semibold uppercase tracking-wide text-white">
            Other Pages
          </h3>
          <ul className="space-y-2 text-[13px] text-neutral-300">
            {FOOTER_OTHER_PAGES.map((item) => (
              <li key={item}>
                <Link href="#" className="text-neutral-300 transition-colors hover:text-white">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-[12px] font-semibold uppercase tracking-wide text-white">
            Download App
          </h3>
          <div className="space-y-2">
            <Image
              src="/icons/google-play.svg"
              alt="Get it on Google Play"
              width={124}
              height={40}
              className="h-10 w-auto"
            />
            <Image
              src="/icons/app-store.svg"
              alt="Download on the App Store"
              width={124}
              height={40}
              className="h-10 w-auto"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 py-4 text-center text-[12px] text-neutral-400">
        Copyright © IRDAC Learning. All rights reserved.
      </div>
    </footer>
  );
}
