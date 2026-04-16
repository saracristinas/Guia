import React, { useEffect } from 'react';
import { Users, AlertTriangle, Shield, Lightbulb } from 'lucide-react';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ContentCard from '@/components/shared/ContentCard';
import ComparisonBlock from '@/components/shared/ComparisonBlock';
import AccordionSection from '@/components/shared/AccordionSection';
import ChecklistBlock from '@/components/shared/ChecklistBlock';
import ModuleNav from '@/components/shared/ModuleNav';
import { markModuleVisited } from '@/lib/progressStore';

export default function Networking() {
  useEffect(() => { markModuleVisited('networking'); }, []);

  const topicos = [
    {
      title: 'O que é networking de verdade',
      content: 'Não é adicionar 500 pessoas no LinkedIn. Não é puxar saco de recrutador. Networking é construir relações profissionais baseadas em troca real: interesse genuíno, contribuição, e manutenção de contato ao longo do tempo. Uma conexão de qualidade vale mais que 100 conexões vazias.'
    },
    {
      title: 'Como conversar com recrutadores',
      content: 'Seja direta e profissional. "Olá, [nome]. Vi a vaga de [cargo] e me identifiquei com o perfil. Trabalho com [área] e gostaria de saber mais sobre a oportunidade." Não mande mensagens longas, não use emojis em excesso, não peça "uma chance". Mostre que pesquisou sobre a empresa e que seu interesse tem fundamento.'
    },
    {
      title: 'Como manter contato profissional',
      content: 'Não basta conectar — é preciso manter. Comente posts relevantes de pessoas da sua área. Compartilhe aprendizados de vez em quando. Envie uma mensagem breve quando ver algo que lembra a pessoa. O objetivo é que, quando uma oportunidade surgir, seu nome venha à mente.'
    },
    {
      title: 'Como usar LinkedIn com inteligência',
      content: 'Perfil completo e atualizado. Publicações ocasionais sobre o que está aprendendo — não precisa ser todos os dias. Interações genuínas, não automáticas. Evite posts excessivamente emotivos ou reclamatórios. LinkedIn é vitrine: mostre o profissional que você quer ser percebida como.'
    },
    {
      title: 'Como se apresentar em eventos',
      content: 'Se for a um evento ou meetup: "Oi, meu nome é [nome]. Trabalho com [área] e estou explorando [interesse]." Curto, claro, honesto. Não precisa impressionar ninguém. Pergunte sobre o trabalho da outra pessoa — gente gosta de falar de si. Depois, mantenha contato.'
    },
    {
      title: 'Como filtrar gente ruim',
      content: 'Nem todo mundo que te adiciona ou quer conversar tem boas intenções. Observe: quem só fala de si, quem pede favores sem oferecer nada, quem fala mal de todo mundo, quem te puxa para negatividade. Distância educada é uma habilidade, não uma falta de educação.'
    },
  ];

  const alertas = [
    {
      title: 'Excesso de abertura',
      content: 'Compartilhar vulnerabilidades profissionais com desconhecidos ou semi-conhecidos é arriscado. No início da carreira, a tendência é querer se conectar rápido — mas se abrir demais com quem não conhece pode expor fragilidades que serão usadas contra você. Dose. Observe. Avalie antes de confiar.'
    },
    {
      title: 'Carência de aprovação',
      content: 'Se você busca validação constante ("Será que estou indo bem?", "Você acha que vou conseguir?"), vai atrair dois tipos de pessoas: as que dizem o que você quer ouvir (e não te ajudam) e as que percebem a carência e se aproveitam. Busque feedback, não aprovação. A diferença é sutil, mas crucial.'
    },
    {
      title: 'Amizades que puxam para baixo',
      content: 'Pessoas que ridicularizam suas ambições, que dizem "pra quê tanto esforço?", que minimizam seus planos — não são aliadas. São âncoras. Você não precisa cortá-las, mas precisa reconhecer que a opinião dessas pessoas não deve guiar suas decisões profissionais.'
    },
    {
      title: 'Confusão entre apoio e manipulação',
      content: 'Nem todo mundo que oferece ajuda quer ajudar. Algumas pessoas oferecem "mentoria" para exercer controle. Outras oferecem "amizade" para obter informações. Apoio real não exige nada em troca, não te diminui e não te faz sentir que deve algo. Se se sentir em dívida emocional, questione.'
    },
  ];

  const comparacoes = [
    {
      bad: 'Mandar mensagem para um recrutador: "Oi, tudo bem? Estou procurando emprego, será que você pode me ajudar?"',
      good: '"Olá, [nome]. Vi que a [empresa] tem uma vaga de [cargo]. Tenho experiência em [área] e gostaria de entender melhor o perfil buscado. Pode me direcionar?"'
    },
    {
      bad: 'Postar no LinkedIn: "Deus sabe o meu valor!! Quem quiser me contratar, aqui estou! 🙏🙏"',
      good: 'Compartilhar um aprendizado real: "Esta semana aprendi sobre [tema] e percebi como isso se conecta com minha experiência em [área]. Segue um resumo do que achei mais relevante."'
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={Users}
        title="Networking e Relacionamentos Profissionais"
        subtitle="Criar conexões sem ingenuidade. Construir rede sem se expor. Manter relações que te movem para frente."
      />

      <ContentCard variant="dark" className="mb-8">
        <p className="text-sm text-primary-foreground/90 leading-relaxed">
          Você confia fácil nas pessoas. Isso é uma qualidade humana, mas no ambiente profissional, pode ser um risco. 
          Networking inteligente é sobre construir relações úteis e saudáveis — não sobre ser a pessoa mais popular 
          da rede. Este módulo te ensina a se conectar com estratégia e proteção.
        </p>
      </ContentCard>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-4">Fundamentos de networking</h2>
        <AccordionSection items={topicos} defaultOpen="item-0" />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-4">Na prática: o que evitar e o que preferir</h2>
        <ComparisonBlock items={comparacoes} />
      </section>

      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <h2 className="text-lg font-semibold text-foreground">Alertas importantes</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Esses são padrões de comportamento que merecem sua atenção. Não para te assustar — para te proteger.
        </p>
        <AccordionSection items={alertas} />
      </section>

      <ChecklistBlock
        moduleId="networking"
        title="Checklist de networking — passos concretos"
        items={[
          'Atualizei meu perfil do LinkedIn de forma profissional',
          'Conectei-me com pelo menos 5 pessoas relevantes para minha área',
          'Comentei de forma construtiva em uma publicação profissional',
          'Identifiquei pelo menos 1 relação que me puxa para baixo',
          'Pratiquei minha apresentação pessoal em voz alta',
          'Separei contatos profissionais de contatos sociais',
        ]}
      />

      <ModuleNav currentModuleId="networking" />
    </div>
  );
}