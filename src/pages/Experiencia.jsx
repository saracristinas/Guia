import React, { useEffect } from 'react';
import { Star, ArrowRight } from 'lucide-react';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ContentCard from '@/components/shared/ContentCard';
import ChecklistBlock from '@/components/shared/ChecklistBlock';
import ModuleNav from '@/components/shared/ModuleNav';
import { markModuleVisited } from '@/lib/progressStore';

function DescricaoComparativa({ titulo, ruim, mediana, estrategica }) {
  return (
    <ContentCard title={titulo} className="mb-6">
      <div className="space-y-3 mt-2">
        <div className="bg-destructive/5 border border-destructive/15 rounded-lg p-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-destructive">Descrição ruim</span>
          <p className="text-sm text-foreground/70 mt-1 italic">"{ruim}"</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-amber-700">Descrição mediana</span>
          <p className="text-sm text-foreground/70 mt-1 italic">"{mediana}"</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-green-700">Descrição estratégica</span>
          <p className="text-sm text-foreground/80 mt-1 italic">"{estrategica}"</p>
        </div>
      </div>
    </ContentCard>
  );
}

export default function Experiencia() {
  useEffect(() => { markModuleVisited('experiencia'); }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={Star}
        title="Sua Experiência como Vantagem"
        subtitle="Você não está começando do zero. Está subestimando o que já viveu. Este módulo te ensina a traduzir experiência em valor profissional."
      />

      <ContentCard variant="dark" className="mb-8">
        <p className="text-sm text-primary-foreground/90 leading-relaxed">
          Trabalhar como atendente júnior e monitora de qualidade na Contex não é "nada". É uma base que muitos 
          candidatos a estágio não têm. O problema é que você provavelmente descreve isso como algo simples — 
          quando na verdade desenvolveu competências que empresas procuram. Aqui vamos traduzir isso em linguagem 
          profissional.
        </p>
      </ContentCard>

      {/* O que a experiência desenvolve */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-5">O que sua experiência já desenvolveu em você</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <ContentCard variant="success">
            <h4 className="font-semibold text-foreground text-sm mb-2">Como atendente</h4>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li>• Comunicação sob pressão com clientes reais</li>
              <li>• Resolução de problemas em tempo real</li>
              <li>• Gestão emocional em situações de conflito</li>
              <li>• Rotina e disciplina de trabalho</li>
              <li>• Multitarefa e organização de demandas</li>
            </ul>
          </ContentCard>
          <ContentCard variant="success">
            <h4 className="font-semibold text-foreground text-sm mb-2">Como monitora de qualidade</h4>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li>• Pensamento analítico e senso crítico</li>
              <li>• Atenção a padrões e detalhes</li>
              <li>• Avaliação de processos e desempenho</li>
              <li>• Documentação de não-conformidades</li>
              <li>• Visão sistêmica de operação</li>
            </ul>
          </ContentCard>
        </div>
      </section>

      {/* Onde essa experiência serve */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-4">Onde essa experiência se aplica</h2>
        <ContentCard>
          <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p><strong className="text-foreground">Suporte e Help Desk:</strong> Você já resolve problemas de clientes — suporte técnico é a versão digital disso. Sua experiência te dá a base comportamental; o técnico se aprende.</p>
            <p><strong className="text-foreground">Customer Success:</strong> Acompanhar a satisfação do cliente e garantir que ele tenha sucesso. Sua vivência com atendimento e qualidade é diretamente aplicável.</p>
            <p><strong className="text-foreground">QA e Qualidade:</strong> Você já monitora qualidade. Em QA de software, a lógica é semelhante: verificar se algo funciona como deveria, documentar falhas, sugerir melhorias.</p>
            <p><strong className="text-foreground">Operações:</strong> Controle de processos, padronização, melhoria contínua. Tudo que você faz na monitoria é aplicável aqui.</p>
            <p><strong className="text-foreground">Área administrativa:</strong> Organização, rotina, contato com processos internos — sua rotina já te preparou para isso.</p>
          </div>
        </ContentCard>
      </section>

      {/* Comparações de descrições */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-5">Como descrever sua experiência</h2>
        <p className="text-sm text-muted-foreground mb-5">
          A mesma experiência pode ser descrita de forma fraca, mediana ou estratégica. A diferença está na 
          consciência de valor. Veja as três versões:
        </p>

        <DescricaoComparativa
          titulo="No currículo — Atendente Júnior"
          ruim="Atendente. Atendia ligações e resolvia problemas."
          mediana="Atendente júnior com experiência em atendimento ao cliente, resolução de demandas e suporte."
          estrategica="Atendente júnior responsável por atendimento direto ao cliente, resolução de demandas em primeiro nível, acompanhamento de satisfação e contribuição para melhoria contínua do processo de atendimento."
        />

        <DescricaoComparativa
          titulo="No currículo — Monitora de Qualidade"
          ruim="Monitorava a qualidade dos atendimentos."
          mediana="Monitora de qualidade responsável por avaliar atendimentos e dar feedbacks."
          estrategica="Monitora de qualidade com atuação em análise de desempenho de atendentes, identificação de não-conformidades, elaboração de feedbacks estruturados e contribuição para indicadores de melhoria operacional."
        />

        <DescricaoComparativa
          titulo="No LinkedIn — Resumo profissional"
          ruim="Em busca de novas oportunidades. Tenho experiência com atendimento."
          mediana="Profissional com experiência em atendimento ao cliente e monitoria de qualidade."
          estrategica="Profissional com experiência em atendimento ao cliente e garantia de qualidade. Atuação prática em análise de desempenho, acompanhamento de padrões operacionais e comunicação com equipes. Em busca de oportunidade para aplicar e desenvolver competências em áreas como qualidade, suporte, operações ou customer success."
        />
      </section>

      {/* Como falar em entrevista */}
      <section className="mb-10">
        <ContentCard title="Como falar dessa experiência em entrevista" icon={ArrowRight}>
          <div className="space-y-3 text-sm text-muted-foreground leading-relaxed mt-2">
            <p><strong className="text-foreground">Não diga:</strong> "Ah, eu faço atendimento, essas coisas." Isso minimiza.</p>
            <p><strong className="text-foreground">Diga:</strong> "Atuo na área de atendimento e qualidade. No dia a dia, lido com demandas de clientes, acompanho indicadores de desempenho e contribuo para a padronização dos processos da equipe."</p>
            <p><strong className="text-foreground">Se perguntarem o que aprendeu:</strong> "Aprendi a lidar com pressão, a me comunicar com clareza sob estresse e a ter um olhar analítico sobre processos. Essa experiência me mostrou que gosto de áreas que envolvem melhoria contínua e padrão de qualidade."</p>
            <p>Perceba: você não inventou nada. Apenas descreveu a mesma realidade com consciência e intenção.</p>
          </div>
        </ContentCard>
      </section>

      <ChecklistBlock
        moduleId="experiencia"
        title="Checklist — valorizando sua experiência"
        items={[
          'Reescrevi a descrição do meu cargo atual no currículo de forma estratégica',
          'Atualizei meu LinkedIn com descrição consciente da experiência',
          'Pratiquei falar sobre minha experiência de forma profissional em voz alta',
          'Identifiquei pelo menos 3 competências que desenvolvi no trabalho atual',
          'Parei de usar a frase "só trabalho com atendimento"',
        ]}
      />

      <ModuleNav currentModuleId="experiencia" />
    </div>
  );
}
