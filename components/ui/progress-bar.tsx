'use client';

import React from 'react';

interface ProgressBarProps {
  /**
   * Progress value between 0 and 100
   */
  value: number;
  /**
   * Optional label to show with the progress
   */
  label?: string;
  /**
   * Color variant for the progress bar
   */
  variant?: 'primary' | 'success' | 'warning' | 'danger';
  /**
   * Size of the progress bar
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Show percentage text
   */
  showPercentage?: boolean;
  /**
   * Custom color class for the progress fill
   */
  color?: string;
  className?: string;
}

const variantMap = {
  primary: 'bg-[var(--primary-red)]',
  success: 'bg-green-500',
  warning: 'bg-yellow-500',
  danger: 'bg-red-500',
};

const heightMap = {
  sm: 'h-[4px]',
  md: 'h-[8px]',
  lg: 'h-[12px]',
};

/**
 * ProgressBar Component
 *
 * A reusable progress bar component for displaying progress/completion status.
 * Used in learning cards to show course progress.
 *
 * @example
 * ```tsx
 * <ProgressBar value={65} variant="primary" showPercentage />
 * <ProgressBar value={80} label="Course Progress" size="lg" />
 * ```
 */
export function ProgressBar({
  value,
  label,
  variant = 'primary',
  size = 'md',
  showPercentage = true,
  color,
  className = '',
}: ProgressBarProps) {
  // Ensure value is between 0 and 100
  const normalizedValue = Math.min(Math.max(value, 0), 100);
  const fillColor = color || variantMap[variant];
  const height = heightMap[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Label (optional) */}
      {label && (
        <span className="text-[13px] font-semibold text-[var(--primary-red)] whitespace-nowrap">
          {label}
        </span>
      )}

      {/* Progress bar container */}
      <div className={`flex-1 ${height} bg-[#F0F0F0] rounded-[4px] overflow-hidden`}>
        <div
          className={`${height} ${fillColor} rounded-[4px] transition-all duration-300`}
          style={{ width: `${normalizedValue}%` }}
          role="progressbar"
          aria-valuenow={normalizedValue}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>

      {/* Percentage text (optional) */}
      {showPercentage && (
        <span className="text-[11px] text-[#888888] font-medium whitespace-nowrap min-w-[35px]">
          {normalizedValue}%
        </span>
      )}
    </div>
  );
}
