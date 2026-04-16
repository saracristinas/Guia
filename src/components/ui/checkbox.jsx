import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Checkbox({ checked, onCheckedChange, className, disabled }) {
  return (
    <button
      role="checkbox"
      aria-checked={checked}
      onClick={() => onCheckedChange?.(!checked)}
      disabled={disabled}
      className={cn(
        "relative inline-flex items-center justify-center w-5 h-5 border-2 border-border rounded-md transition-colors",
        checked ? "bg-accent border-accent" : "bg-background",
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:border-accent",
        className
      )}
    >
      {checked && <Check className="w-3 h-3 text-accent-foreground" />}
    </button>
  );
}
