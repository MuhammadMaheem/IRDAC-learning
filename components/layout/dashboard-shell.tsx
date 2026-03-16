'use client';

import { usePathname } from 'next/navigation';
import { Sidebar } from './sidebar';
import { Navbar } from './navbar';

interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const pathname = usePathname();
  const shouldHideSidebar =
    pathname.startsWith('/research/upload') || pathname.startsWith('/dashboard/research');

  return (
    <div className="flex bg-[#F8F9FA] min-h-screen">
      {!shouldHideSidebar ? <Sidebar /> : null}
      <div className={`flex-1 flex flex-col min-h-screen ${shouldHideSidebar ? '' : 'md:ml-72'}`}>
        <Navbar />
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
