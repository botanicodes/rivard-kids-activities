import type { ComponentProps } from 'react';

import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'ghost';

export type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-white text-violet-700 shadow-lg hover:bg-violet-50 focus-visible:ring-white',
  ghost: 'bg-white/15 text-white hover:bg-white/25 focus-visible:ring-white',
};

export const Button = ({
  variant = 'primary',
  className,
  type = 'button',
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={cn(
      'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 font-bold transition-colors',
      'focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60',
      variants[variant],
      className,
    )}
    {...props}
  />
);
