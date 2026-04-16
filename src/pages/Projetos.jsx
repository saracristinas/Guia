import React, { useEffect, useState } from 'react';
import { FolderOpen, Code, Search, Headphones } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ContentCard from '@/components/shared/ContentCard';
import ChecklistBlock from '@/components/shared/ChecklistBlock';
import ModuleNav from '@/components/shared/ModuleNav';
import { markModuleVisited } from '@/lib/progressStore';

export default function Projetos() {
  useEffect(() => { markModuleVisited('projetos'); }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={FolderOpen}
        title="Projetos e Desenvolvimento Prático"
        subtitle="Crescimento não depende só de curso. Projetos práticos — mesmo simples — geram repertório, confiança e diferencial."
      />

      <ContentCard variant="dark" className="mb-8">
        <p className="text-sm text-primary-foreground/90 leading-relaxed">
          Projeto não significa necessariamente programar algo complexo. Pode ser um checklist que você criou, 
          um documento que organizou, uma análise que fez por conta própria. O importante é sair da passividade 
          e começar a produzir. Quem produz aprende mais rápido, constrói portfólio e tem o que mostrar.
        </p>
      </ContentCard>

      {/* O que são projetos */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-4">Tipos de projeto que geram valor</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <ContentCard>
            <h4 className="font-semibold text-foreground text-sm mb-2">Projetos pessoais</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">Algo que você cria por iniciativa própria: uma planilha de controle, uma análise simples, um documento. Mostra iniciativa e capacidade de execução independente.</p>
          </ContentCard>
          <ContentCard>
            <h4 className="font-semibold text-foreground text-sm mb-2">Projetos de estudo</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">Exercícios de cursos transformados em algo mostrável. Não precisa ser original — precisa demonstrar que você aplicou o que aprendeu.</p>
          </ContentCard>
          <ContentCard>
            <h4 className="font-semibold text-foreground text-sm mb-2">Projetos internos</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">Melhorias que você propõe no seu trabalho atual: padronização de um processo, checklist para equipe, análise de indicadores. Isso mostra visão e proatividade.</p>
          </ContentCard>
          <ContentCard>
            <h4 className="font-semibold text-foreground text-sm mb-2">Atividades práticas</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">Participar de desafios online, responder a problemas reais de comunidades, contribuir com documentação. Tudo que gera prática conta.</p>
          </ContentCard>
        </div>
      </section>

      {/* Sugestões por trilha */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-4">Sugestões práticas por área de interesse</h2>

        <Tabs defaultValue="tech" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="tech" className="text-xs sm:text-sm">Tecnologia</TabsTrigger>
            <TabsTrigger value="qa" className="text-xs sm:text-sm">QA / Qualidade</TabsTrigger>
            <TabsTrigger value="atendimento" className="text-xs sm:text-sm">Atendimento / Ops</TabsTrigger>
          </TabsList>

          <TabsContent value="tech">
            <ContentCard icon={Code} title="Se quiser seguir para tecnologia">
              <div className="space-y-4 mt-2 text-sm">
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Pequenos estudos guiados</h5>
                  <p className="text-muted-foreground">Comece com lógica de programação (variáveis, condições, loops). Plataformas como Grasshopper ou freeCodeCamp são gratuitas. Não comece por frameworks — comece pela base.</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Páginas simples</h5>
                  <p className="text-muted-foreground">Crie uma página HTML simples sobre você. Não precisa ser bonita — precisa funcionar. Isso já é um projeto. Depois melhore aos poucos.</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Documentação</h5>
                  <p className="text-muted-foreground">Documente o que está aprendendo. Um repositório no GitHub com anotações de estudo já é portfólio. Mostra consistência e organização.</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Mini desafios</h5>
                  <p className="text-muted-foreground">Resolva um problema por dia em plataformas de exercícios. O objetivo não é acertar sempre — é praticar raciocínio lógico.</p>
                </div>
              </div>
            </ContentCard>
          </TabsContent>

          <TabsContent value="qa">
            <ContentCard icon={Search} title="Se quiser seguir para qualidade ou QA">
              <div className="space-y-4 mt-2 text-sm">
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Checklist de qualidade</h5>
                  <p className="text-muted-foreground">Crie um checklist de verificação para um processo do seu trabalho atual. Defina critérios, classifique por prioridade e documente.</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Análise de falhas</h5>
                  <p className="text-muted-foreground">Escolha um processo que você conhece, identifique onde falhas acontecem com mais frequência e proponha uma melhoria simples. Documente.</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Casos de teste simples</h5>
                  <p className="text-muted-foreground">Escolha um aplicativo que você usa e escreva cenários de teste: "Se eu fizer X, o esperado é Y. Resultado: Z." Isso é a base de QA em software.</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Raciocínio lógico de verificação</h5>
                  <p className="text-muted-foreground">Pratique identificar padrões e exceções. "O que deveria acontecer? O que aconteceu? Qual é a diferença?" Esse raciocínio é o core de qualquer trabalho de QA.</p>
                </div>
              </div>
            </ContentCard>
          </TabsContent>

          <TabsContent value="atendimento">
            <ContentCard icon={Headphones} title="Se quiser seguir para atendimento, suporte ou operações">
              <div className="space-y-4 mt-2 text-sm">
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Padronização de respostas</h5>
                  <p className="text-muted-foreground">Crie modelos de resposta para situações recorrentes no atendimento. Organize por tipo de demanda, tom de comunicação e nível de urgência.</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Organização de processos</h5>
                  <p className="text-muted-foreground">Mapeie um processo do seu dia a dia: quais são as etapas? Onde costuma haver gargalo? O que poderia ser melhorado? Documente em formato simples.</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Scripts de melhoria</h5>
                  <p className="text-muted-foreground">Escreva sugestões de melhoria para processos que você percebe que têm falhas. Mesmo que não sejam implementadas, isso mostra visão e iniciativa.</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Fluxos de acompanhamento</h5>
                  <p className="text-muted-foreground">Crie um fluxo simples de acompanhamento: como garantir que um cliente foi bem atendido? Quais etapas de follow-up fazem sentido?</p>
                </div>
              </div>
            </ContentCard>
          </TabsContent>
        </Tabs>
      </section>

      <ContentCard variant="accent" className="mb-8">
        <p className="text-sm text-foreground/80 leading-relaxed">
          <strong>Lembre-se:</strong> Projeto não é sobre impressionar. É sobre mostrar que você age, pensa e 
          produz. Qualquer coisa que você criar — mesmo simples — já te coloca à frente de quem nunca fez nada.
        </p>
      </ContentCard>

      <ChecklistBlock
        moduleId="projetos"
        title="Checklist — começando a produzir"
        items={[
          'Escolhi uma área de interesse para focar',
          'Criei ou iniciei um pequeno projeto prático',
          'Documentei o que fiz ou o que aprendi',
          'Identifiquei uma melhoria possível no meu trabalho atual',
          'Separei 30 minutos para prática intencional esta semana',
        ]}
      />

      <ModuleNav currentModuleId="projetos" />
    </div>
  );
}