import React from 'react';
import { cn } from '@/lib/utils';

export function Progress({ value = 0, className }) {
  return (
    <div className={cn("w-full bg-secondary rounded-full h-2 overflow-hidden", className)}>
      <div
        className="bg-accent h-full transition-all duration-300 rounded-full"
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  );
}
