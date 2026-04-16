import React, { useEffect } from 'react';
import { Briefcase, ShieldCheck, AlertTriangle, Eye } from 'lucide-react';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ContentCard from '@/components/shared/ContentCard';
import ComparisonBlock from '@/components/shared/ComparisonBlock';
import AccordionSection from '@/components/shared/AccordionSection';
import ChecklistBlock from '@/components/shared/ChecklistBlock';
import ModuleNav from '@/components/shared/ModuleNav';
import { markModuleVisited } from '@/lib/progressStore';
export default function Postura() {
  useEffect(() => { markModuleVisited('postura'); }, []);

  const principios = [
    {
      title: 'Observe antes de se expor',
      content: 'Nos primeiros dias e semanas de qualquer novo trabalho, sua principal tarefa é observar. Observe quem tem influência, como as coisas funcionam, quais são os códigos não falados. Não tente se posicionar antes de entender o terreno. A observação é sua melhor proteção e sua melhor escola.'
    },
    {
      title: 'Pontualidade não é gentileza — é requisito',
      content: 'Chegar atrasada repetidamente, mesmo que "só uns minutinhos", comunica desorganização e falta de respeito ao tempo dos outros. Pontualidade é a forma mais simples de mostrar profissionalismo. Não precisa chegar 30 minutos antes — mas chegue no horário, sempre.'
    },
    {
      title: 'Consistência vale mais que intensidade',
      content: 'Não adianta ter um dia incrível e três dias displicentes. O que constrói reputação é a regularidade: entregar sempre, responder sempre, estar presente sempre. Gestores lembram de quem é consistente, não de quem brilha uma vez e some.'
    },
    {
      title: 'Discrição é inteligência',
      content: 'Não comente sobre a vida dos colegas. Não participe de fofocas. Não exponha suas opiniões sobre pessoas da equipe para outros colegas. Em ambiente corporativo, informação é moeda. Quem fala demais sobre outros perde credibilidade.'
    },
    {
      title: 'Diferença entre colega, aliado e amigo',
      content: 'Colega é quem trabalha com você — trate com respeito e profissionalismo. Aliado é quem te apoia em contextos específicos — cultive com inteligência. Amigo é vínculo pessoal — e no trabalho, são raros. Não trate todo mundo como amigo. Muita gente confunde gentileza com amizade e se expõe de formas que depois se arrepende.'
    },
    {
      title: 'Leitura de contexto: quando falar e quando calar',
      content: 'Se o ambiente está tenso, não é hora de piada. Se o gestor está apressado, não é hora de explicação longa. Se um colega está desabafando, às vezes ouvir é mais inteligente que opinar. Ler o contexto é ajustar seu comportamento à situação — não por submissão, mas por inteligência social.'
    },
    {
      title: 'Limites de intimidade no trabalho',
      content: 'Não conte seus problemas pessoais para todo mundo. Não exponha suas inseguranças profissionais para colegas que mal conhece. Ser humana e ser profissional não são opostos — mas no trabalho, mantenha um filtro. O que você compartilha pode ser usado contra você ou distorcer a forma como te enxergam.'
    },
  ];

  const comportamentos = [
    {
      bad: 'Chegar e já querer ser parte do grupo, contando coisas pessoais e tentando criar intimidade rápida.',
      good: 'Ser simpática e respeitosa, mas observar a dinâmica por algumas semanas antes de se abrir.'
    },
    {
      bad: 'Comentar sobre a postura de um colega para outros colegas: "Você viu o que o João fez?"',
      good: 'Se algo te incomoda ou afeta o trabalho, leve ao gestor com fatos. Fora isso, silêncio.'
    },
    {
      bad: 'Rir e concordar com piadas ou comentários que te incomodam para não parecer chata.',
      good: 'Não reagir, mudar de assunto ou sair. Você não precisa rir do que não te respeita.'
    },
    {
      bad: 'Contar para uma colega nova que tem medo de ser demitida e que acha que não dá conta do trabalho.',
      good: 'Guardar vulnerabilidades para pessoas de confiança fora do trabalho. No trabalho, mostre disposição.'
    },
  ];

  const perigosos = [
    'A pessoa que é super simpática nos primeiros dias e quer saber tudo sobre você — pode estar mapeando, não se conectando.',
    'O colega que fala mal de todo mundo para você — ele fala de você para todo mundo também.',
    'A pessoa que te elogia muito e depois pede favores que extrapolam seu papel — está te usando.',
    'O grupo que te inclui rápido demais — verifique se a inclusão é genuína ou se estão buscando uma aliada contra alguém.',
  ];

  const checklist = [
    'Observei a dinâmica da equipe antes de me posicionar',
    'Mantive pontualidade esta semana',
    'Não participei de fofoca ou comentário sobre colegas',
    'Mantive um filtro sobre informações pessoais que compartilhei',
    'Identifiquei a diferença entre colegas, aliados e amigos no trabalho',
    'Li o contexto antes de me manifestar em uma situação',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={Briefcase}
        title="Postura no Ambiente de Trabalho"
        subtitle="Saber o que fazer é importante. Saber como se portar é o que define se você vai ser respeitada, lembrada e considerada para crescer."
      />

      <ContentCard variant="dark" className="mb-8">
        <p className="text-sm text-primary-foreground/90 leading-relaxed">
          Postura profissional não é ser fria ou fingir ser alguém que você não é. É saber dosar abertura e reserva, 
          simpatia e limite, presença e discrição. A maioria dos problemas de profissionais no início da carreira não 
          vem de incompetência técnica — vem de postura inadequada.
        </p>
      </ContentCard>

      {/* Princípios */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold text-foreground">Princípios de postura profissional</h2>
        </div>
        <AccordionSection items={principios} defaultOpen="item-0" />
      </section>

      {/* Comportamentos */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-4">Comportamento que ajuda vs. comportamento que prejudica</h2>
        <ComparisonBlock items={comportamentos} />
      </section>

      {/* Comportamentos perigosos */}
      <section className="mb-10">
        <ContentCard variant="alert" title="Comportamentos que parecem simpáticos, mas podem ser perigosos" icon={AlertTriangle}>
          <ul className="space-y-3 mt-2">
            {perigosos.map((item, i) => (
              <li key={i} className="text-sm text-foreground/80 leading-relaxed flex items-start gap-2">
                <span className="text-destructive mt-0.5 font-bold">!</span>
                {item}
              </li>
            ))}
          </ul>
        </ContentCard>
      </section>

      {/* Equilíbrio */}
      <ContentCard icon={Eye} title="Como agir sem parecer fria e sem ser vulnerável demais" className="mb-8">
        <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
          <p>Existe um meio-termo entre ser uma muralha e ser um livro aberto. A chave é: seja acessível, mas não seja totalmente transparente. Sorria, cumprimente, participe — mas guarde suas vulnerabilidades para quem mereceu sua confiança ao longo do tempo.</p>
          <p>Na prática: responda perguntas pessoais de forma leve e breve. "Como foi seu fim de semana?" — "Foi tranquilo, descansei bastante." Não precisa contar os detalhes. Não precisa mentir. Apenas dose.</p>
          <p>A pessoa que é respeitosamente reservada é mais bem vista do que a que se expõe em excesso. Isso não é frieza — é maturidade.</p>
        </div>
      </ContentCard>

      <ChecklistBlock
        moduleId="postura"
        title="Checklist de postura — prática semanal"
        items={checklist}
      />

      <ModuleNav currentModuleId="postura" />
    </div>
  );
}