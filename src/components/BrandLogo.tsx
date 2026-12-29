import React from 'react';
import { BRAND } from '../config/brand';

interface BrandLogoProps {
  variant?: 'onLight' | 'onDark' | 'mono';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const BrandMarkSvg: React.FC<{ className?: string; variant?: 'dark' | 'light' | 'mono' }> = ({
  className = 'h-10 w-10',
  variant = 'dark',
}) => {
  if (variant === 'mono') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="currentColor" strokeWidth="2.6" />
        <path
          d="M22 20c3.6-2.8 7.2-1.2 10 .8 2.8-2 6.4-3.6 10-.8 4.4 3.4 4.2 10.6 1.6 17.4-1.8 4.8-3.4 10.6-6.2 10.6-2.2 0-2.8-4.8-5.4-4.8s-3.2 4.8-5.4 4.8c-2.8 0-4.4-5.8-6.2-10.6C17.8 30.6 17.6 23.4 22 20z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M23 31.5c2.8 2.5 6 3.7 9 3.7s6.2-1.2 9-3.7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  const bg = variant === 'light' ? '#FAF8F4' : '#0B2B26';
  const tooth = variant === 'light' ? '#0B2B26' : '#FAF8F4';
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="14" fill={bg} stroke="#C8A46B" strokeWidth="2.4" />
      <path
        d="M22 20c3.6-2.8 7.2-1.2 10 .8 2.8-2 6.4-3.6 10-.8 4.4 3.4 4.2 10.6 1.6 17.4-1.8 4.8-3.4 10.6-6.2 10.6-2.2 0-2.8-4.8-5.4-4.8s-3.2 4.8-5.4 4.8c-2.8 0-4.4-5.8-6.2-10.6C17.8 30.6 17.6 23.4 22 20z"
        fill="none"
        stroke={tooth}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M22.5 31c3 2.8 6.4 4 9.5 4s6.5-1.2 9.5-4" fill="none" stroke="#C8A46B" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M47 13l1.3 3.4L51.8 18l-3.5 1.3L47 22.8l-1.3-3.5L42.2 18l3.5-1.6L47 13z" fill="#C8A46B" />
    </svg>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'onLight',
  size = 'md',
  showTagline = true,
}) => {
  const isDarkBg = variant === 'onDark';
  const markSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const titleSize = size === 'sm' ? 'text-[15px]' : size === 'lg' ? 'text-[22px]' : 'text-[18px]';
  const tagSize = size === 'sm' ? 'text-[8px]' : size === 'lg' ? 'text-[10px]' : 'text-[9px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <BrandMarkSvg
        className={`${markSize} shrink-0`}
        variant={variant === 'mono' ? 'mono' : 'dark'}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.04em] uppercase ${titleSize} ${
            isDarkBg ? 'text-white' : 'text-pine'
          }`}
        >
          {BRAND.name}
        </span>
        {showTagline && (
          <span
            className={`mt-1 font-bold tracking-[0.16em] uppercase ${tagSize} ${
              isDarkBg ? 'text-gold-light' : 'text-gold-text'
            }`}
          >
            {BRAND.tagline}
          </span>
        )}
      </span>
    </span>
  );
};
