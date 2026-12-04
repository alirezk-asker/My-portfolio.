import React from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 'sm', className = '' }) => {
  const dimensions =
    size === 'lg'
      ? 'w-12 h-12 rounded-full'
      : size === 'md'
        ? 'w-9 h-9 rounded-xl'
        : 'w-7 h-7 rounded-[8px]';

  return (
    <span
      className={`inline-flex items-center justify-center bg-[#001EFF] text-white shrink-0 select-none ${dimensions} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={size === 'lg' ? 'w-6 h-6' : size === 'md' ? 'w-5 h-5' : 'w-4 h-4'}
      >
        <path
          d="M12 4.2L4.8 19.5H8.55L10.1 16H13.9L15.45 19.5H19.2L12 4.2ZM10.95 13.3L12 10.7L13.05 13.3H10.95Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
};
