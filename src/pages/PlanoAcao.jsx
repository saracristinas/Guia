import React, { useEffect } from 'react';
import { Target, Clock, Calendar, Rocket, ArrowRight, Square, MinusCircle, PlusCircle, Zap } from 'lucide-react';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ContentCard from '@/components/shared/ContentCard';
import ChecklistBlock from '@/components/shared/ChecklistBlock';
import ModuleNav from '@/components/shared/ModuleNav';
import { markModuleVisited } from '@/lib/progressStore';

export default function PlanoAcao() {
  useEffect(() => { markModuleVisited('plano-acao'); }, []);

  const semana = [
    'Revisar e atualizar o currículo com descrições estratégicas (módulo Experiência)',
    'Criar ou atualizar o perfil do LinkedIn com posicionamento claro',
    'Definir 2-3 áreas de interesse para direcionar candidaturas',
    'Completar o módulo de Comunicação Profissional e praticar 3 falas em voz alta',
    'Escrever seu pitch pessoal de 30-60 segundos',
    'Anotar 3 habilidades que já tem e 3 que quer desenvolver',
  ];

  const mes = [
    'Começar uma rotina diária de 30 minutos de estudo na área escolhida',
    'Enviar pelo menos 3-5 candidaturas direcionadas por semana',
    'Praticar todas as perguntas do Simulador de Entrevista',
    'Conectar-se com 15-20 profissionais relevantes no LinkedIn',
    'Iniciar um projeto prático simples (módulo Projetos)',
    'Pedir feedback sobre currículo a alguém de confiança',
    'Completar todos os módulos da plataforma',
    'Criar planilha de controle de candidaturas',
  ];

  const trimestre = [
    'Ter pelo menos 1 entrevista realizada (mesmo que não passe, a experiência é valiosa)',
    'Ter um pequeno portfólio ou evidência de projeto prático',
    'Manter rotina de estudo consistente por 3 meses',
    'Ter melhorado visivelmente a comunicação profissional',
    'Ter identificado e trabalhado pelo menos 2 pontos de autossabotagem',
    'Ter expandido rede de contatos profissionais',
    'Ser capaz de falar sobre si mesma com clareza e segurança',
    'Ter clareza sobre o próximo passo da carreira',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={Target}
        title="Plano de Ação Final"
        subtitle="Tudo o que você viu até aqui condensado em um plano concreto, progressivo e realista. Não tente fazer tudo ao mesmo tempo — avance com consistência."
      />

      <ContentCard variant="dark" className="mb-10">
        <p className="text-sm text-primary-foreground/90 leading-relaxed">
          Este plano é o seu mapa. Não é rígido — adapte conforme sua realidade. Mas não use "flexibilidade" 
          como desculpa para não fazer nada. O objetivo é ação progressiva: um passo por vez, todos os dias, 
          na direção certa.
        </p>
      </ContentCard>

      {/* Esta semana */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold text-foreground">O que fazer esta semana</h2>
        </div>
        <ChecklistBlock
          moduleId="plano-acao-semana"
          items={semana}
        />
      </section>

      {/* Este mês */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold text-foreground">O que fazer neste mês</h2>
        </div>
        <ChecklistBlock
          moduleId="plano-acao-mes"
          items={mes}
        />
      </section>

      {/* Próximos 3 meses */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Rocket className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold text-foreground">O que alcançar nos próximos 3 meses</h2>
        </div>
        <ChecklistBlock
          moduleId="plano-acao-trimestre"
          items={trimestre}
        />
      </section>

      {/* Resumo final */}
      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-foreground">Resumo final: de onde você está para onde pode ir</h2>

        <ContentCard variant="success" icon={PlusCircle} title="O que você já tem">
          <ul className="space-y-2 mt-2 text-sm text-foreground/80">
            <li>• Experiência real de trabalho (atendimento + monitoria de qualidade)</li>
            <li>• Contato com rotina corporativa e processos</li>
            <li>• Capacidade de observação e análise</li>
            <li>• Interesse por aprendizado e leitura</li>
            <li>• Afinidade com tecnologia e universo digital</li>
            <li>• Disposição para mudar — ou você não estaria aqui</li>
          </ul>
        </ContentCard>

        <ContentCard variant="alert" icon={MinusCircle} title="O que precisa parar de fazer">
          <ul className="space-y-2 mt-2 text-sm text-foreground/80">
            <li>• Subestimar sua experiência — ela tem valor, e agora você sabe como comunicar isso</li>
            <li>• Deixar a insegurança decidir por você — ela é sinal, não sentença</li>
            <li>• Confiar rápido demais sem observar — postura no trabalho exige filtro</li>
            <li>• Esperar "estar pronta" para agir — ninguém está 100% pronta</li>
            <li>• Comparar seu interior com o exterior dos outros — é uma armadilha</li>
            <li>• Aceitar influências que te puxam para baixo — escolha com quem anda</li>
          </ul>
        </ContentCard>

        <ContentCard variant="accent" icon={Zap} title="O que precisa começar a fazer">
          <ul className="space-y-2 mt-2 text-sm text-foreground/80">
            <li>• Falar sobre si mesma com consciência e postura — não com desculpa</li>
            <li>• Estudar com consistência, mesmo que pouco por dia</li>
            <li>• Candidatar-se a vagas com estratégia, não por desespero</li>
            <li>• Treinar comunicação profissional — é habilidade, não dom</li>
            <li>• Produzir algo — qualquer projeto prático já te diferencia</li>
            <li>• Pedir feedback e agir sobre ele</li>
            <li>• Agir com medo, em vez de esperar o medo passar</li>
          </ul>
        </ContentCard>

        <ContentCard variant="dark" icon={ArrowRight} title="O que pode destravar sua entrada no mercado">
          <div className="space-y-3 text-sm text-primary-foreground/90 leading-relaxed">
            <p>Não é um diploma. Não é uma conexão mágica. Não é sorte.</p>
            <p>O que destrava é a combinação de: <strong>clareza sobre o que quer</strong> + <strong>preparo consistente</strong> + <strong>postura madura</strong> + <strong>ação repetida</strong>.</p>
            <p>Você não precisa ser a candidata perfeita. Precisa ser a candidata que sabe se comunicar, que entende seu valor, que demonstra disposição para aprender e que se posiciona com firmeza — mesmo sendo nova.</p>
            <p>Essa plataforma te deu a estrutura. Agora a ação é sua.</p>
          </div>
        </ContentCard>
      </section>

      <ModuleNav currentModuleId="plano-acao" />
    </div>
  );
}