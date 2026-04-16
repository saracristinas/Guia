import React, { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ModuleNav from '@/components/shared/ModuleNav';
import { markModuleVisited } from '@/lib/progressStore';
import ConselhosDia from '@/components/shared/diario/ConselhosDia';
import Anotacoes from '@/components/shared/diario/Anotacoes';
import Reflexao from '@/components/shared/diario/Reflexao';
import BackupDados from '@/components/shared/diario/BackupDados';
import Evolucao from '@/components/shared/diario/Evolucao';

const ABAS = [
  { id: 'conselhos', label: 'Conselhos do Dia', component: ConselhosDia },
  { id: 'anotacoes', label: 'Anotações', component: Anotacoes },
  { id: 'reflexao', label: 'Reflexão', component: Reflexao },
  { id: 'backup', label: 'Backup dos Dados', component: BackupDados },
  { id: 'evolucao', label: 'Evolução', component: Evolucao },
];

export default function DiarioDevelopment() {
  const [abaAtiva, setAbaAtiva] = useState('conselhos');

  useEffect(() => {
    markModuleVisited('diario');
  }, []);

  const AbaComponent = ABAS.find(aba => aba.id === abaAtiva)?.component;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={BookOpen}
        title="Diário de Desenvolvimento"
        subtitle="Um espaço pessoal para refletir, registrar e acompanhar sua evolução profissional e pessoal."
      />

      {/* Abas */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2 border-b border-border pb-4">
          {ABAS.map(aba => (
            <button
              key={aba.id}
              onClick={() => setAbaAtiva(aba.id)}
              className={`px-4 py-2 text-sm font-medium transition-all duration-200 border-b-2 -mb-4 ${
                abaAtiva === aba.id
                  ? 'text-accent border-accent'
                  : 'text-muted-foreground border-transparent hover:text-foreground'
              }`}
            >
              {aba.label}
            </button>
          ))}
        </div>
      </div>

      {/* Conteúdo da Aba */}
      <div className="min-h-screen">
        {AbaComponent && <AbaComponent />}
      </div>

      <ModuleNav />
    </div>
  );
}
