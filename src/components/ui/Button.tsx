'use client';
import { ComponentProps } from 'react';
import clsx from 'clsx';

type Props = ComponentProps<'button'> & {
  variant?: 'ghost' | 'solid' | 'primary';
  size?: 'sm' | 'md';
  loading?: boolean;
};

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  loading,
  disabled,
  children,
  ...rest
}: Props) {
  return (
    <button
      className={clsx(
        "button",
        `button-${variant}`,
        `button-${size}`,
        (disabled || loading) && "button-disabled",
        className
      )}
      disabled={disabled || loading}
      {...rest}
    >
      {children}
    </button>
  );
}
