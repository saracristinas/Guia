import React, { useState, useEffect } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { toggleChecklist, getModuleChecklist, getChecklistProgress } from '@/lib/progressStore';
import { Progress } from '@/components/ui/progress';

export default function ChecklistBlock({ moduleId, items, title }) {
  const [checklist, setChecklist] = useState({});

  useEffect(() => {
    setChecklist(getModuleChecklist(moduleId));
  }, [moduleId]);

  const handleToggle = (itemId) => {
    toggleChecklist(moduleId, itemId);
    setChecklist(getModuleChecklist(moduleId));
  };

  const progress = getChecklistProgress(moduleId, items.length);

  return (
    <div className="bg-card border border-border rounded-xl p-5 md:p-6">
      {title && <h4 className="font-semibold text-foreground mb-1">{title}</h4>}
      <div className="flex items-center gap-3 mb-4">
        <Progress value={progress} className="h-1.5 flex-1" />
        <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">{progress}%</span>
      </div>
      <div className="space-y-3">
        {items.map((item, i) => {
          const id = `${moduleId}-${i}`;
          const done = checklist[id] || false;
          return (
            <label key={id} className="flex items-start gap-3 cursor-pointer group">
              <Checkbox checked={done} onCheckedChange={() => handleToggle(id)} className="mt-0.5" />
              <span className={`text-sm leading-relaxed transition-all ${done ? 'line-through text-muted-foreground/60' : 'text-foreground'}`}>
                {item}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
