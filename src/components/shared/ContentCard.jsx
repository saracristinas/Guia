import React from 'react';
import { cn } from '@/lib/utils';

export default function ContentCard({ title, icon: Icon, children, className, variant = 'default' }) {
  const variants = {
    default: 'bg-card border border-border',
    alert: 'bg-destructive/5 border border-destructive/20',
    success: 'bg-green-50 border border-green-200',
    accent: 'bg-accent/5 border border-accent/20',
    dark: 'bg-primary text-primary-foreground',
  };

  return (
    <div className={cn("rounded-xl p-5 md:p-6", variants[variant], className)}>
      {(title || Icon) && (
        <div className="flex items-center gap-2.5 mb-4">
          {Icon && <Icon className={cn("w-5 h-5", variant === 'dark' ? 'text-primary-foreground/80' : 'text-accent')} />}
          {title && (
            <h3 className={cn("font-semibold text-base", variant === 'dark' ? 'text-primary-foreground' : 'text-foreground')}>
              {title}
            </h3>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
