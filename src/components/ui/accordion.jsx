import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Accordion({ children, type = 'single', defaultValue = [] }) {
  const [value, setValue] = useState(defaultValue);

  const handleToggle = (itemValue) => {
    if (type === 'single') {
      setValue(value[0] === itemValue ? [] : [itemValue]);
    } else {
      setValue(
        value.includes(itemValue)
          ? value.filter(v => v !== itemValue)
          : [...value, itemValue]
      );
    }
  };

  return (
    <div>
      {React.Children.map(children, child => {
        if (!React.isValidElement(child)) return null;
        return React.cloneElement(child, { openValues: value, onToggle: handleToggle });
      })}
    </div>
  );
}

export function AccordionItem({ value: itemValue, onToggle, openValues, className, children }) {
  const isOpen = openValues?.includes(itemValue);

  return (
    <div className={cn("border-b border-border pb-3 mb-3 last:border-b-0 last:mb-0", className)}>
      {React.Children.map(children, child => {
        if (!React.isValidElement(child)) return null;
        return React.cloneElement(child, { isOpen, onToggle, itemValue });
      })}
    </div>
  );
}

export function AccordionTrigger({ children, isOpen, onToggle, itemValue, className }) {
  return (
    <button
      onClick={() => onToggle(itemValue)}
      className={cn(
        "w-full px-0 py-3 flex items-center justify-between hover:text-accent transition-colors text-left",
        className
      )}
    >
      {children}
      <ChevronDown
        className={cn("w-5 h-5 transition-transform flex-shrink-0 text-muted-foreground", isOpen && "rotate-180")}
      />
    </button>
  );
}

export function AccordionContent({ children, isOpen, className }) {
  if (!isOpen) return null;
  return (
    <div className={cn("px-0 py-3 text-foreground", className)}>
      {children}
    </div>
  );
}
