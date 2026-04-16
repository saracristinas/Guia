import React, { useEffect } from 'react';
import { TrendingUp, ThumbsUp, ThumbsDown, Award } from 'lucide-react';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ContentCard from '@/components/shared/ContentCard';
import AccordionSection from '@/components/shared/AccordionSection';
import ChecklistBlock from '@/components/shared/ChecklistBlock';
import ModuleNav from '@/components/shared/ModuleNav';
import { markModuleVisited } from '@/lib/progressStore';

export default function Crescimento() {
  useEffect(() => { markModuleVisited('crescimento'); }, []);

  const topicos = [
    {
      title: 'Como aprender rápido em um ambiente novo',
      content: 'Não tente aprender tudo de uma vez. Nos primeiros 30 dias, foque em três coisas: entender o que é esperado de você, como a equipe funciona e quem são as pessoas-chave. Anote tudo. Pergunte com qualidade. Repita o que aprendeu para fixar. Velocidade de aprendizado se constrói com método, não com pressa.'
    },
    {
      title: 'Como observar processos com intenção',
      content: 'Observar não é só olhar — é entender o "porquê" de cada etapa. Quando alguém te ensina algo, pergunte: "Qual é o objetivo final desse processo?" Isso te dá visão sistêmica. Quem entende o propósito executa melhor, identifica problemas antes e propõe melhorias com mais propriedade.'
    },
    {
      title: 'Como fazer boas perguntas',
      content: 'Perguntas boas mostram que você está pensando, não que está perdida. "Posso fazer de qualquer jeito?" é vaga. "Pelo que entendi, o formato ideal seria X — estou certa?" mostra raciocínio. Antes de perguntar, pense: o que eu já sei? O que falta? O que estou supondo?'
    },
    {
      title: 'Como pedir feedback sem parecer insegura',
      content: '"Como estou indo?" soa genérico e carente. "Sobre a tarefa X que entreguei, tem algum ponto que posso melhorar?" soa maduro. Feedback é ferramenta de crescimento — mas a forma como você pede define como ele será recebido.'
    },
    {
      title: 'Como lidar com erro de forma profissional',
      content: 'Errou? (1) Assuma. (2) Corrija ou proponha correção. (3) Identifique o que causou. (4) Mostre que não vai repetir. Justificar, culpar alguém ou minimizar são reações que destroem credibilidade. Profissionais erram. O que diferencia é a reação.'
    },
    {
      title: 'Como mostrar interesse sem parecer forçada',
      content: 'Não é sobre bajular. É sobre participar. Faça perguntas sobre projetos, ofereça ajuda quando fizer sentido, mostre que está prestando atenção. Interesse genuíno se manifesta na ação — não em elogios excessivos ao chefe.'
    },
    {
      title: 'Como ser lembrada de forma positiva',
      content: 'As pessoas lembram de quem: cumpre o que promete, entrega no prazo, assume responsabilidade, é confiável e não gera drama. Não é sobre ser perfeita — é sobre ser previsível no bom sentido. Quem pode contar com você quando precisa vai te recomendar quando surgir oportunidade.'
    },
    {
      title: 'Como aproveitar pequenas oportunidades',
      content: 'Ninguém começa com grandes projetos. Começa com tarefas pequenas bem feitas. Quando alguém pedir um voluntário, levante a mão. Quando alguém precisar de ajuda, ofereça. Cada pequena ação é uma moeda de credibilidade. Acumule essas moedas.'
    },
    {
      title: 'Como não se esconder demais',
      content: 'Ficar quieta demais não te protege — te torna invisível. E quem é invisível não cresce. Participar não exige falar muito. Exige falar algo relevante de vez em quando. Uma observação boa em uma reunião vale mais que 10 concordâncias silenciosas.'
    },
  ];

  const ajudam = [
    'Entregar antes do prazo quando possível',
    'Perguntar sobre o propósito das tarefas',
    'Anotar instruções e não precisar que repitam',
    'Oferecer ajuda quando percebe necessidade',
    'Aceitar feedback sem levar para o pessoal',
    'Mostrar evolução visível ao longo do tempo',
    'Ser a mesma pessoa em bons e maus dias',
  ];

  const travam = [
    'Reclamar antes de tentar resolver',
    'Repetir os mesmos erros por não prestar atenção',
    'Se esconder quando deveria participar',
    'Levar tudo para o lado pessoal',
    'Comparar-se com colegas em voz alta',
    'Esperar que reconheçam sem mostrar resultado',
    'Fazer só o mínimo necessário e achar que é suficiente',
  ];

  const amadurecimento = [
    'Aceita feedback sem se justificar automaticamente',
    'Assume erro sem precisar que apontem',
    'Diferencia crítica pessoal de crítica ao trabalho',
    'Pede ajuda de forma proativa e objetiva',
    'Mantém postura mesmo em dias difíceis',
    'Entende que crescimento é processo, não evento',
    'Cuida da reputação sem precisar de validação constante',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={TrendingUp}
        title="Crescimento Dentro da Empresa"
        subtitle="Entrar é o primeiro passo. O que você faz depois é o que define se vai crescer ou estagnar."
      />

      <ContentCard variant="accent" className="mb-8">
        <p className="text-sm text-foreground/80 leading-relaxed">
          A maioria das pessoas que estagna no trabalho não falta competência técnica — falta postura de 
          crescimento. Crescer dentro de uma empresa é sobre como você lida com o dia a dia, não sobre ter 
          um grande momento de destaque. Este módulo te prepara para o que vem depois de conseguir a vaga.
        </p>
      </ContentCard>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-4">Fundamentos para crescer</h2>
        <AccordionSection items={topicos} defaultOpen="item-0" />
      </section>

      {/* Atitudes */}
      <div className="grid md:grid-cols-2 gap-4 mb-10">
        <ContentCard variant="success" icon={ThumbsUp} title="Atitudes que ajudam a crescer">
          <ul className="space-y-2 mt-2">
            {ajudam.map((item, i) => (
              <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                <span className="text-green-600">✓</span>{item}
              </li>
            ))}
          </ul>
        </ContentCard>
        <ContentCard variant="alert" icon={ThumbsDown} title="Atitudes que travam crescimento">
          <ul className="space-y-2 mt-2">
            {travam.map((item, i) => (
              <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                <span className="text-destructive">✗</span>{item}
              </li>
            ))}
          </ul>
        </ContentCard>
      </div>

      <ContentCard icon={Award} title="Sinais de amadurecimento profissional" className="mb-8">
        <p className="text-sm text-muted-foreground mb-3">Se você perceber que está fazendo isso naturalmente, está amadurecendo:</p>
        <ul className="space-y-2">
          {amadurecimento.map((item, i) => (
            <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
              <span className="text-accent font-bold">→</span>{item}
            </li>
          ))}
        </ul>
      </ContentCard>

      <ChecklistBlock
        moduleId="crescimento"
        title="Checklist de crescimento — prática semanal"
        items={[
          'Fiz uma pergunta de qualidade sobre um processo ou tarefa',
          'Pedi feedback específico sobre uma entrega',
          'Ofereci ajuda a alguém da equipe',
          'Anotei algo que aprendi de novo no trabalho',
          'Participei ativamente de uma conversa ou reunião',
          'Mantive postura profissional mesmo em dia difícil',
        ]}
      />

      <ModuleNav currentModuleId="crescimento" />
    </div>
  );
}