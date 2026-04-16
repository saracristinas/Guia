import React from 'react';
import { cn } from '@/lib/utils';

export function Button({ children, variant = 'default', className, ...props }) {
  const variants = {
    default: 'bg-accent text-accent-foreground hover:bg-accent/90',
    ghost: 'hover:bg-secondary text-foreground',
    outline: 'border border-border hover:bg-secondary',
  };

  return (
    <button
      className={cn(
        "px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
