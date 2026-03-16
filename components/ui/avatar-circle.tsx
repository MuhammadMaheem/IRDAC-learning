'use client';

import React, { ReactNode } from 'react';
import Image from 'next/image';

interface AvatarCircleProps {
  /**
   * Icon path or ReactNode to display inside the circle
   */
  children?: ReactNode;
  /**
   * Image URL to display as icon
   */
  iconPath?: string;
  /**
   * Alt text for the image (if using iconPath)
   */
  alt?: string;
  /**
   * Color variant for the background
   */
  variant?: 'primary' | 'secondary' | 'tertiary' | 'custom';
  /**
   * Custom background color class
   */
  bgColor?: string;
  /**
   * Size of the avatar
   */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: {
    container: 'w-[28px] h-[28px]',
    image: 24,
  },
  md: {
    container: 'w-[36px] h-[36px]',
    image: 18,
  },
  lg: {
    container: 'w-[48px] h-[48px]',
    image: 24,
  },
};

const variantMap = {
  primary: 'bg-[var(--primary-red-light)] border border-[var(--primary-red-border)]',
  secondary: 'bg-blue-50 border border-blue-200',
  tertiary: 'bg-green-50 border border-green-200',
  custom: '',
};

/**
 * AvatarCircle Component
 *
 * A reusable circular avatar component for displaying icons or initials.
 * Used throughout the dashboard for consistent icon display.
 *
 * @example
 * ```tsx
 * <AvatarCircle iconPath="/icons/activity.svg" alt="Activity" />
 * <AvatarCircle variant="primary">JD</AvatarCircle>
 * ```
 */
export function AvatarCircle({
  children,
  iconPath,
  alt = 'Avatar',
  variant = 'primary',
  bgColor,
  size = 'md',
  className = '',
}: AvatarCircleProps) {
  const sizeConfig = sizeMap[size];
  const bgClass = variant === 'custom' && bgColor ? bgColor : variantMap[variant];

  return (
    <div
      className={`${sizeConfig.container} rounded-full ${bgClass} flex items-center justify-center shrink-0 ${className}`}
      role="img"
      aria-label={alt}
    >
      {iconPath ? (
        <Image
          src={iconPath}
          alt={alt}
          width={sizeConfig.image}
          height={sizeConfig.image}
          className="object-contain"
        />
      ) : (
        children
      )}
    </div>
  );
}
