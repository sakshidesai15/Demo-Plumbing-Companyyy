import React from 'react';
import { BUSINESS } from '../config/business';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  className = '',
}) => {
  const isDark = variant === 'dark';

  return (
    <span className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="44"
          height="44"
          rx="8"
          fill={isDark ? '#ffffff' : '#0e407d'}
        />
        <path
          d="M22 8C22 8 13 18.2 13 24.5C13 29.47 17.03 33.5 22 33.5C26.97 33.5 31 29.47 31 24.5C31 18.2 22 8 22 8Z"
          fill={isDark ? '#008ca0' : '#008ca0'}
        />
        <path
          d="M22 14.5C22 14.5 17 20.4 17 24.5C17 27.26 19.24 29.5 22 29.5C24.76 29.5 27 27.26 27 24.5C27 20.4 22 14.5 22 14.5Z"
          fill={isDark ? '#06294f' : '#ffffff'}
          fillOpacity={isDark ? '0.28' : '0.92'}
        />
        <path
          d="M19 24.5C19 22.7 20.2 20.8 21.5 19.2"
          stroke={isDark ? '#ffffff' : '#0e407d'}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none text-left">
        <span
          className={`font-display text-[19px] font-extrabold tracking-tight whitespace-nowrap ${
            isDark ? 'text-white' : 'text-[#133166]'
          }`}
        >
          {BUSINESS.shortName.toUpperCase()}
        </span>
        <span
          className={`font-body text-[11px] font-semibold tracking-[0.18em] uppercase mt-1 whitespace-nowrap ${
            isDark ? 'text-[#7cd4e0]' : 'text-[#008ca0]'
          }`}
        >
          Company
        </span>
      </span>
    </span>
  );
};
