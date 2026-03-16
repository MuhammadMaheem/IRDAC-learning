'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AuthFormLayout } from './auth-form-layout';
import { useAuthStore } from '@/stores/auth-store';

const PASSWORD_CONSTRAINTS = [
  'Use 8 or more characters',
  'One Uppercase and one lowercase character',
  'One special character',
  'One number',
];

export function RegisterForm() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, name, password, terms }),
      });

      const body = await res.json();

      if (!res.ok) {
        if (body.errors) {
          const errs: Record<string, string> = {};
          for (const err of body.errors) {
            errs[err.path] = err.message;
          }
          setFieldErrors(errs);
        } else {
          setError(body.message ?? 'Registration failed');
        }
        return;
      }

      setUser(body.data);
      router.push('/dashboard');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthFormLayout
      title={
        <>
          Welcome to IRDAC Learning
          <br />
          Admin Profile
        </>
      }
      description="Join IRDAC Learning to access research insights, learning programs, and exclusive resources."
      bottomText="Already a member?"
      bottomLink={{ text: 'Log in', href: '/login' }}
      showSocialLogin={false}
      showDivider={false}
    >
      <form onSubmit={handleSubmit} noValidate>
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>
        )}

        {/* Email Field */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-[13px] font-medium text-foreground">
            Email
          </label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            className="w-full h-12 rounded-lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {fieldErrors.email && (
            <p className="text-xs text-red-500">{fieldErrors.email}</p>
          )}
        </div>

        {/* Username Field */}
        <div className="space-y-2 mt-3">
          <label htmlFor="username" className="text-[13px] font-medium text-foreground">
            Username
          </label>
          <Input
            id="username"
            type="text"
            autoComplete="username"
            spellCheck={false}
            className="w-full h-12 rounded-lg"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {fieldErrors.name && (
            <p className="text-xs text-red-500">{fieldErrors.name}</p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-2 mt-3">
          <label htmlFor="password" className="text-[13px] font-medium text-foreground">
            Password
          </label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              className="w-full h-12 rounded-lg pr-20"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              title={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-muted-foreground hover:text-foreground opacity-80 hover:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md px-1"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              <span className="text-sm font-medium">{showPassword ? 'Hide' : 'Show'}</span>
            </button>
          </div>
          {fieldErrors.password && (
            <p className="text-xs text-red-500">{fieldErrors.password}</p>
          )}

          {/* Password Constraints */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4 mt-3 text-[12px] text-muted-foreground">
            {PASSWORD_CONSTRAINTS.map((constraint, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60"></div>
                <span>{constraint}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Terms Checkbox */}
        <div className="flex items-start gap-3 mt-8">
          <div className="flex items-center h-5 mt-0.5">
            <input
              id="terms"
              type="checkbox"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary accent-primary cursor-pointer"
            />
          </div>
          <label htmlFor="terms" className="text-sm text-foreground leading-relaxed cursor-pointer">
            I agree to the Terms of Service and acknowledge you&apos;ve read our Privacy Policy.
          </label>
        </div>
        {fieldErrors.terms && (
          <p className="text-xs text-red-500 mt-1">{fieldErrors.terms}</p>
        )}

        {/* Submit Button */}
        <Button
          className="w-full sm:w-[50%] h-12 mt-6 rounded-3xl"
          size="lg"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Creating account...' : 'Create an account'}
        </Button>
      </form>
    </AuthFormLayout>
  );
}
