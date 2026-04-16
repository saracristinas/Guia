import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import modules from '@/lib/moduleData';

export default function ModuleNav({ currentModuleId }) {
  const idx = modules.findIndex(m => m.id === currentModuleId);
  const prev = idx > 0 ? modules[idx - 1] : null;
  const next = idx < modules.length - 1 ? modules[idx + 1] : null;

  return (
    <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
      {prev ? (
        <Link to={prev.path}>
          <Button variant="ghost" className="gap-1 text-xs sm:text-sm text-muted-foreground hover:text-foreground h-8 px-2 sm:px-3">
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{prev.shortLabel || prev.label}</span>
            <span className="sm:hidden">Voltar</span>
          </Button>
        </Link>
      ) : <div />}
      {next ? (
        <Link to={next.path}>
          <Button className="gap-1 bg-accent hover:bg-accent/90 text-accent-foreground text-xs sm:text-sm h-8 px-2 sm:px-3">
            <span className="hidden sm:inline">{next.shortLabel || next.label}</span>
            <span className="sm:hidden">Próximo</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </Link>
      ) : <div />}
    </div>
  );
}
