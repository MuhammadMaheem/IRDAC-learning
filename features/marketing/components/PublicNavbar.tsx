'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { NAV_LINKS } from '@/features/marketing/constants/home.constants';

function isActiveRoute(pathname: string, href: string): boolean {
  if (href === '/') {
    return pathname === '/';
  }
  return pathname.startsWith(href);
}

export function PublicNavbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F96559]">
      <div className="mx-auto flex w-full max-w-300 items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center">

          <Image
            src="/Icons/logo-square-big.png"
            alt="IRDAC Learning"
            width={128}
            height={50}
            className="h-11 w-auto"
            priority
          />
          <Image
            src="/Icons/IDAC-Learning-rectangle.png"
            alt="IRDAC Learning"
            width={128}
            height={50}
            className="h-11 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'inline-flex min-h-11 items-center text-[12px] font-medium uppercase tracking-widest transition-colors',
                isActiveRoute(pathname, item.href)
                  ? '!text-white'
                  : '!text-white/90 hover:!text-white'
              )}
            >
              <span className="flex items-center gap-1.5">
                {item.label}
                {item.label === 'SERVICES' && (
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="opacity-90">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/login"
            className="inline-flex min-h-11 items-center px-3 text-[12px] font-bold uppercase tracking-widest !text-white transition-colors hover:text-white/80"
          >
            SIGN IN
          </Link>
          <Link
            href="/register"
            className="inline-flex min-h-[38px] items-center rounded-sm bg-white px-5 text-[12px] font-bold uppercase tracking-widest text-[#FC6B5B] transition-colors hover:bg-white/90"
          >
            SIGN UP
          </Link>
        </div>
      </div>

      <nav className="mx-auto flex w-full max-w-300 items-center gap-5 overflow-x-auto px-4 pb-3 lg:hidden sm:px-6 lg:px-8 border-t border-white/20 pt-3">
        {NAV_LINKS.map((item) => (
          <Link
            key={`mobile-${item.label}`}
            href={item.href}
            className={cn(
              'whitespace-nowrap py-1 text-[11px] font-medium uppercase tracking-wide',
              isActiveRoute(pathname, item.href) ? 'text-white font-bold' : 'text-white/90'
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
