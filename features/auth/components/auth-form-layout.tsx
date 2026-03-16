'use client';

import Link from 'next/link';
import Image from 'next/image';
import React, { ReactNode } from 'react';

interface AuthFormLayoutProps {
  title: string | ReactNode;
  description: string;
  children: ReactNode;
  bottomText?: string;
  bottomLink?: {
    text: string;
    href: string;
  };
  showSocialLogin?: boolean;
  showDivider?: boolean;
  logoSrc?: string;
}

/**
 * AuthFormLayout Component
 *
 * A reusable layout wrapper for authentication forms (login, register, etc.).
 * Handles common auth form structure: logo, title, description, form fields, and social login.
 *
 * @example
 * ```tsx
 * <AuthFormLayout
 *   title="Welcome"
 *   description="Sign in with your credentials"
 *   bottomLink={{ text: "Create account", href: "/register" }}
 * >
 *   <form onSubmit={handleSubmit} noValidate>
 *     <FormField name="email" type="email" label="Email" />
 *     <FormField name="password" type="password" label="Password" />
 *   </form>
 * </AuthFormLayout>
 * ```
 */
export function AuthFormLayout({
  title,
  description,
  children,
  bottomText,
  bottomLink,
  showSocialLogin = true,
  showDivider = true,
  logoSrc = '/Icons/Logo.jpg',
}: AuthFormLayoutProps) {
  return (
    <div className="flex w-full flex-col px-6 py-10 lg:px-12 xl:px-5 max-w-xl">
      {/* Logo */}
      <div className="mb-14">
        <Image
          src={logoSrc}
          alt="IRDAC Learning Logo"
          width={150}
          height={64}
          className="h-16 w-auto object-contain rounded-lg shadow-sm"
          priority
        />
      </div>

      {/* Title and Description */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold uppercase text-foreground tracking-tight mb-3">
          {title}
        </h1>
        <p className="text-muted-foreground text-[15px] leading-relaxed pr-8">{description}</p>
      </div>

      {/* Form content is provided by child forms (e.g., LoginForm/RegisterForm). */}
      <div className="space-y-6">
        {children}
      </div>

      {/* Bottom Text and Link */}
      {bottomText || bottomLink ? (
        <div className="mt-8 text-center text-sm text-muted-foreground">
          {bottomText}{' '}
          {bottomLink && (
            <Link href={bottomLink.href} className="text-primary font-medium hover:underline">
              {bottomLink.text}
            </Link>
          )}
        </div>
      ) : null}

      {/* Divider and Social Login */}
      {showDivider && showSocialLogin && (
        <>
          <div className="mt-8 flex items-center justify-center w-full">
            <div className="h-px bg-border flex-1"></div>
            <span className="text-sm text-muted-foreground font-medium px-4">Continue with</span>
            <div className="h-px bg-border flex-1"></div>
          </div>

          <div className="mt-6">
            <button
              type="button"
              className="w-full h-12 rounded-lg text-foreground font-medium flex items-center justify-center gap-3 transition-all border border-[#E5E7EB] hover:bg-gray-50"
            >
              Login with Google
              <Image src="/Icons/flat-color-icons_google.svg" alt="Google" width={18} height={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
