import type { Metadata } from 'next';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { AuthShowcase } from '@/features/auth/components/AuthShowcase';

export const metadata: Metadata = {
  title: 'Admin Login - IRDAC Learning',
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full bg-background font-sans">
      {/* Left side: Form */}
      <div className="flex-1 flex flex-col justify-center items-center  w-full">
        <LoginForm />
      </div>

      {/* Right side: Showcase */}
      <div className="hidden lg:flex lg:w-1/2 p-4">
        <AuthShowcase />
      </div>
    </div>
  );
}
