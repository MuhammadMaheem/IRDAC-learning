import React, { ReactNode } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  /** Page title */
  title: string;
  /** Optional page subtitle/description */
  description?: string;
  /** Breadcrumb navigation items */
  breadcrumbs?: Breadcrumb[];
  /** Title class name override */
  titleClassName?: string;
  /** Description class name override */
  descriptionClassName?: string;
  /** Breadcrumb container class name override */
  breadcrumbClassName?: string;
  /** Optional: Custom content to render after title */
  children?: ReactNode;
}

/**
 * Generic page header component.
 * Replaces hardcoded DashboardHeader pattern.
 * Provides consistent page heading with breadcrumbs.
 *
 * @example
 * ```tsx
 * <PageHeader
 *   title="Welcome to Admin Dashboard"
 *   description="Access your research, learning resources, and updates in one place."
 *   breadcrumbs={[
 *     { label: 'Welcome' },
 *     { label: 'Dashboard' },
 *   ]}
 * />
 *
 * // Or with custom content
 * <PageHeader
 *   title="Research"
 *   breadcrumbs={[{ label: 'Dashboard' }, { label: 'Research' }]}
 * >
 *   <CustomFilters />
 * </PageHeader>
 * ```
 */
export function PageHeader({
  title,
  description,
  breadcrumbs,
  titleClassName = '',
  descriptionClassName = '',
  breadcrumbClassName = '',
  children,
}: PageHeaderProps) {
  return (
    <div className="mb-8">
      {/* Breadcrumbs */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <div
          className={cn(
            'flex items-center text-[13px] mb-3 text-[var(--text-secondary)] font-medium',
            breadcrumbClassName
          )}
        >
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <Image src="/Icons/Path 2-1.svg" alt="Arrow" width={6} height={6} />}
              <span
                className={cn(
                  'mx-2',
                  idx === breadcrumbs.length - 1 && 'text-[var(--primary-red)] font-medium'
                )}
              >
                {crumb.label}
              </span>
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Title */}
      <h1
        className={cn(
          'text-[38px] md:text-[42px] font-[800] text-[var(--text-primary)] tracking-tight uppercase leading-none',
          titleClassName
        )}
      >
        {title}
      </h1>

      {/* Description */}
      {description && (
        <p
          className={cn(
            'text-[15px] text-[var(--text-secondary)] font-normal mt-2',
            descriptionClassName
          )}
        >
          {description}
        </p>
      )}

      {/* Custom children */}
      {children}
    </div>
  );
}
