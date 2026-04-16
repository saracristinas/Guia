import React from 'react';

export default function ModuleHeader({ icon: Icon, title, subtitle }) {
  return (
    <div className="mb-8 md:mb-10">
      <div className="flex items-center gap-3 mb-3">
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-accent" />
          </div>
        )}
        <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">{title}</h1>
      </div>
      {subtitle && (
        <p className="text-muted-foreground leading-relaxed max-w-2xl ml-[52px]">{subtitle}</p>
      )}
    </div>
  );
}
