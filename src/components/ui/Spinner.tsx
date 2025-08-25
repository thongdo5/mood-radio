'use client';
import clsx from 'clsx';

type Props = {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

export function Spinner({ label = 'Loading…', size = 'md', className }: Props) {
  const px = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-8 w-8' : 'h-5 w-5';
  return (
    <span
      role='status'
      aria-live='polite'
      aria-busy='true'
      className={clsx('inline-flex items-center gap-2', className)}
    >
      <svg
        className={clsx('animate-spin', px)}
        viewBox='0 0 24 24'
        fill='none'
        aria-hidden='true'
      >
        <circle
          className='opacity-25'
          cx='12'
          cy='12'
          r='10'
          stroke='currentColor'
          strokeWidth='4'
        />
        <path
          className='opacity-90'
          d='M4 12a8 8 0 018-8'
          stroke='currentColor'
          strokeWidth='4'
        />
      </svg>
      <span className='text-sm text-brand-700'>{label}</span>
    </span>
  );
}
