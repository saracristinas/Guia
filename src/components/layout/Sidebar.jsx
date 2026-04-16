import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Flame, CheckCircle2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import modules from '@/lib/moduleData';
import { getOverallProgress, getProgress } from '@/lib/progressStore';

export default function Sidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [overall, setOverall] = useState(0);
  const [concluded, setConcluded] = useState({});

  useEffect(() => {
    const update = () => {
      setOverall(getOverallProgress());
      const p = getProgress();
      const c = {};
      Object.keys(p).forEach(k => { if (p[k].concluido) c[k] = true; });
      setConcluded(c);
    };
    update();
    window.addEventListener('progress-updated', update);
    return () => window.removeEventListener('progress-updated', update);
  }, []);

  return (
    <aside className={cn(
      "hidden lg:flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300 h-screen sticky top-0",
      collapsed ? "w-[68px]" : "w-[260px]"
    )}>
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-sidebar-primary flex items-center justify-center flex-shrink-0">
            <Flame className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="text-sm font-semibold truncate">Direcionamento</h1>
              <p className="text-xs text-sidebar-foreground/60">Sua trilha profissional</p>
            </div>
          )}
        </div>
        {!collapsed && (
          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-sidebar-foreground/60">Progresso geral</span>
              <span className="font-medium text-sidebar-primary">{overall}%</span>
            </div>
            <Progress value={overall} className="h-1.5 bg-sidebar-accent" />
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
        {modules.map((mod) => {
          const Icon = mod.icon;
          const isActive = location.pathname === mod.path;
          const isConcluded = concluded[mod.id];
          return (
            <Link
              key={mod.id}
              to={mod.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group relative",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
              title={collapsed ? mod.label : undefined}
            >
              <Icon className="w-[18px] h-[18px] flex-shrink-0" />
              {!collapsed && <span className="truncate">{mod.label}</span>}
              {isConcluded && !isActive && (
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 ml-auto" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-2 border-t border-sidebar-border">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs text-sidebar-foreground/50 hover:bg-sidebar-accent transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : (
            <><ChevronLeft className="w-4 h-4" /><span>Recolher</span></>
          )}
        </button>
      </div>
    </aside>
  );
}
