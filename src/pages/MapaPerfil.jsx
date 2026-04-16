import React, { useEffect } from 'react';
import { User, Shield, AlertTriangle, Eye, TrendingUp, Heart } from 'lucide-react';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ContentCard from '@/components/shared/ContentCard';
import ModuleNav from '@/components/shared/ModuleNav';
import AccordionSection from '@/components/shared/AccordionSection';
import { markModuleVisited } from '@/lib/progressStore';

export default function MapaPerfil() {
  useEffect(() => { markModuleVisited('perfil'); }, []);

  const pontosFortes = [
    {
      title: 'Experiência com atendimento ao público',
      content: 'Você já lida com pessoas no dia a dia do seu trabalho. Isso te deu repertório de comunicação, paciência e jogo de cintura — mesmo que você não perceba. Muita gente que busca estágio nunca atendeu uma pessoa real. Você já faz isso. Isso é valor.'
    },
    {
      title: 'Experiência com monitoria de qualidade',
      content: 'Monitorar qualidade exige atenção a detalhes, capacidade de análise e pensamento crítico. Você observa processos, identifica falhas e compara com padrões. Essa habilidade é valiosa em áreas como QA, operações, suporte e customer success.'
    },
    {
      title: 'Gosto por leitura',
      content: 'Quem lê desenvolve vocabulário, capacidade de interpretação e raciocínio. Isso é uma vantagem silenciosa. Em ambientes corporativos, quem entende textos, e-mails e documentos com mais facilidade se destaca naturalmente.'
    },
    {
      title: 'Capacidade de observação',
      content: 'Você observa mais do que fala. Isso pode parecer desvantagem, mas em ambientes de trabalho, quem observa antes de agir costuma cometer menos erros. A observação é a base da leitura de ambiente — uma competência crucial.'
    },
    {
      title: 'Afinidade com universo geek e tecnologia',
      content: 'Interesse por cultura geek muitas vezes se traduz em curiosidade tecnológica, familiaridade com ferramentas digitais e capacidade de aprender coisas novas. Se quiser migrar para tecnologia, essa afinidade é um ponto de partida real.'
    },
    {
      title: 'Contato com rotina de trabalho real',
      content: 'Você não está saindo do zero. Já conhece horários, cobrança, dinâmica de equipe, metas e responsabilidades. Muita gente entra no mercado sem saber como funciona o dia a dia de uma empresa. Você já sabe.'
    },
  ];

  const pontosAtencao = [
    {
      title: 'Insegurança crônica',
      content: (
        <div className="space-y-2">
          <p>Insegurança é normal no começo, mas quando ela vira o filtro de todas as suas decisões, ela te paralisa. Você começa a duvidar de coisas que já sabe fazer, a evitar oportunidades e a aceitar menos do que merece.</p>
          <p className="font-medium text-foreground">Por que importa: Insegurança excessiva te faz parecer menos preparada do que realmente é. Recrutadores percebem quando uma candidata não acredita nela mesma.</p>
          <p className="text-green-700">Corrigível? Sim. Com exposição gradual, preparo e prática.</p>
        </div>
      )
    },
    {
      title: 'Autossabotagem — "acho que isso não é pra mim"',
      content: (
        <div className="space-y-2">
          <p>Esse pensamento é o mais perigoso. Ele te convence a desistir antes de tentar. Parece uma análise racional, mas é medo disfarçado de conclusão. A verdade é que você não sabe se é ou não pra você — porque ainda não tentou de verdade.</p>
          <p className="font-medium text-foreground">O que pode dar errado: Você desiste de buscar vagas, para de estudar e volta a acreditar que o máximo que pode alcançar é onde está agora.</p>
          <p className="text-green-700">Corrigível? Sim. Mas exige vigilância constante e ações pequenas que quebrem o ciclo.</p>
        </div>
      )
    },
    {
      title: 'Confiar rápido demais nas pessoas',
      content: (
        <div className="space-y-2">
          <p>No trabalho, nem todo mundo que parece simpático é aliado. Confiar rápido te expõe a situações em que suas vulnerabilidades viram informação para outros. Não se trata de ser desconfiada — se trata de ser observadora antes de se abrir.</p>
          <p className="font-medium text-foreground">Risco: Contar inseguranças para a pessoa errada pode afetar como você é vista pela equipe e gestão.</p>
          <p className="text-amber-700">Precisa de vigilância contínua. Não é algo que se "corrige" — é algo que se administra.</p>
        </div>
      )
    },
    {
      title: 'Dificuldade de comunicação profissional',
      content: (
        <div className="space-y-2">
          <p>Você gosta de conversar, mas sente que não sabe conversar "bem". Isso provavelmente significa que você fala com naturalidade, mas não com estrutura. No ambiente profissional, a diferença entre uma boa comunicação e uma comunicação confusa pode ser o que separa uma promoção de uma estagnação.</p>
          <p className="font-medium text-foreground">Por que importa: Comunicação clara te posiciona como alguém confiável, organizada e madura.</p>
          <p className="text-green-700">Corrigível? Totalmente. É uma habilidade que se treina.</p>
        </div>
      )
    },
    {
      title: 'Dificuldade de leitura de ambiente',
      content: (
        <div className="space-y-2">
          <p>Saber ler o ambiente é entender o que não está sendo dito: quem tem influência, quais são os códigos de comportamento, quando falar e quando apenas observar. Se você não lê bem o ambiente, pode se expor em momentos errados ou confiar em quem não deveria.</p>
          <p className="font-medium text-foreground">O que pode dar errado: Falar demais na hora errada, se posicionar antes de entender a dinâmica, se aliar à pessoa errada.</p>
          <p className="text-amber-700">Precisa de prática e observação intencional.</p>
        </div>
      )
    },
    {
      title: 'Sensação de não pertencimento',
      content: (
        <div className="space-y-2">
          <p>A sensação de "eu não devia estar aqui" é chamada de síndrome do impostor. Ela aparece quando você compara seu interior confuso com o exterior polido de outras pessoas. O problema é que ela te faz recuar, falar menos, aceitar menos e se esconder mais.</p>
          <p className="font-medium text-foreground">Risco real: Você entra em uma empresa e, por medo, não aproveita nenhuma das oportunidades de crescimento que aparecem.</p>
          <p className="text-green-700">Corrigível? Sim. Mas requer que você se exponha mesmo com medo — repetidamente.</p>
        </div>
      )
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={User}
        title="Mapa de Perfil"
        subtitle="Uma análise honesta de onde você está: seus pontos fortes, seus riscos e o que precisa da sua atenção. Não para te criticar — para te mostrar com clareza o terreno em que você está pisando."
      />

      {/* Contexto */}
      <ContentCard variant="dark" className="mb-8">
        <p className="text-sm leading-relaxed text-primary-foreground/90">
          Você trabalha na Contex como atendente júnior e monitora de qualidade. Isso não é "nada" — é uma base. 
          O problema nunca foi falta de experiência. O problema é não saber traduzir o que você já viveu em valor 
          profissional. Este módulo existe para te mostrar o que já está aí e o que precisa de atenção.
        </p>
      </ContentCard>

      {/* Pontos Fortes */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold text-foreground">Pontos fortes que você já tem</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-4">Não são elogios vazios. São competências reais que você desenvolveu, mesmo sem perceber.</p>
        <AccordionSection items={pontosFortes} defaultOpen="item-0" />
      </section>

      {/* Pontos de Atenção */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <h2 className="text-lg font-semibold text-foreground">Pontos de atenção</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Não são defeitos. São áreas que, se não forem trabalhadas, vão te atrapalhar — independentemente de quanto potencial você tenha.
        </p>
        <AccordionSection items={pontosAtencao} defaultOpen="item-0" />
      </section>

      {/* Resumo visual */}
      <ContentCard title="Resumo do perfil" icon={Eye} className="mb-8">
        <div className="grid sm:grid-cols-2 gap-4 mt-2">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-green-700 mb-2">O que você já tem</h4>
            <ul className="space-y-1.5 text-sm text-foreground/80">
              <li>• Experiência real de trabalho</li>
              <li>• Capacidade de observação</li>
              <li>• Interesse por aprendizado</li>
              <li>• Contato com rotina corporativa</li>
              <li>• Visão de qualidade e processos</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-amber-700 mb-2">O que precisa amadurecer</h4>
            <ul className="space-y-1.5 text-sm text-foreground/80">
              <li>• Confiança na própria capacidade</li>
              <li>• Filtro de confiança com pessoas</li>
              <li>• Comunicação com estrutura</li>
              <li>• Leitura de ambiente</li>
              <li>• Ação apesar do medo</li>
            </ul>
          </div>
        </div>
      </ContentCard>

      <ContentCard variant="accent" icon={TrendingUp} title="O que muda quando você amadurece essas áreas">
        <p className="text-sm text-foreground/80 leading-relaxed">
          Você não precisa resolver tudo de uma vez. Mas precisa começar. Cada ponto de atenção que você trabalha 
          te aproxima de um posicionamento profissional mais sólido. A diferença entre quem cresce e quem estagna 
          não é talento — é a capacidade de olhar para si mesma com honestidade e agir a partir disso.
        </p>
      </ContentCard>

      <ModuleNav currentModuleId="perfil" />
    </div>
  );
}