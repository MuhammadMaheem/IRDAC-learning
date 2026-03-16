import type { Metadata } from 'next';
import { RegisterForm } from '@/features/auth/components/RegisterForm';
import { AuthShowcase } from '@/features/auth/components/AuthShowcase';

export const metadata: Metadata = {
  title: 'Admin Register - IRDAC Learning',
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen w-full bg-background font-sans">
      {/* Left side: Form */}
      <div className="flex-1 flex flex-col justify-center items-center w-full">
        <RegisterForm />
      </div>

      {/* Right side: Showcase */}
      <div className="hidden lg:flex lg:w-1/2 p-4">
        <AuthShowcase />
      </div>
    </div>
  );
}
