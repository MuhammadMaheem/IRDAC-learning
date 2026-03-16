import { PublicNavbar } from '@/features/marketing/components/PublicNavbar';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PublicNavbar />
      <main>{children}</main>
    </>
  );
}
