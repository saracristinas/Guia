import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { markModuleVisited, getOverallProgress, getProgress } from '@/lib/progressStore';
import modules from '@/lib/moduleData';

export default function Dashboard() {
  const [overall, setOverall] = useState(0);

  useEffect(() => {
    markModuleVisited('dashboard');
    setOverall(getOverallProgress());
  }, []);

  const competencias = [
    'Autoconhecimento profissional',
    'Comunicação estratégica',
    'Postura corporativa',
    'Inteligência emocional',
    'Planejamento de carreira',
    'Networking consciente',
    'Preparação para entrevistas',
    'Gestão de autossabotagem',
  ];

  const areasModules = modules.slice(1); // remove dashboard

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Hero */}
      <section className="mb-12 md:mb-16">
        <div className="flex items-center gap-2 mb-4">
          <Flame className="w-5 h-5 text-accent" />
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">Plataforma de Direcionamento</span>
        </div>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight mb-4">
          Você ainda está confusa,<br />
          <span className="text-accent">mas aqui existe um caminho.</span>
        </h1>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mb-6">
          Esta plataforma foi construída para te ajudar a sair da confusão e entrar em um estado de clareza, 
          estrutura e ação. Não é sobre motivação vazia — é sobre entender onde você está, reconhecer o que 
          já tem e construir um plano real de entrada e crescimento no mercado de trabalho.
        </p>
        <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mb-8">
          Aqui você vai encontrar direcionamento de carreira, exercícios de comunicação profissional, 
          estratégias contra autossabotagem, simuladores de entrevista e um plano de ação concreto. 
          Cada módulo foi pensado para te mover um passo adiante — sem pressa, mas sem pausa.
        </p>

        <div className="flex flex-col gap-6">
          <Link to="/perfil">
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2 h-12 px-8 text-base font-semibold">
              Começar a jornada
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex flex-col gap-2">
            <Progress value={overall} className="w-full h-3" />
            <span className="text-sm font-medium text-muted-foreground">{overall}% concluído</span>
          </div>
        </div>
      </section>

      {/* Competências */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-5">
          <Sparkles className="w-4 h-4 text-accent" />
          <h2 className="text-lg font-semibold text-foreground">Competências trabalhadas neste sistema</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {competencias.map((c, i) => (
            <div key={i} className="bg-card border border-border rounded-lg p-3 text-sm text-foreground/80">
              {c}
            </div>
          ))}
        </div>
      </section>

      {/* Módulos */}
      <section>
        <h2 className="text-lg font-semibold text-foreground mb-5">Módulos da plataforma</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {areasModules.map((mod) => {
            const Icon = mod.icon;
            const progress = getProgress();
            const visited = progress[mod.id]?.visited;
            return (
              <Link
                key={mod.id}
                to={mod.path}
                className="group bg-card border border-border rounded-xl p-5 hover:border-accent/40 hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/15 transition-colors">
                    <Icon className="w-[18px] h-[18px] text-accent" />
                  </div>
                  {visited && (
                    <span className="text-[10px] font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">Visitado</span>
                  )}
                </div>
                <h3 className="font-medium text-sm text-foreground mb-1">{mod.label}</h3>
                <p className="text-xs text-muted-foreground">Clique para explorar</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}