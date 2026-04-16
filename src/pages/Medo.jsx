import React, { useEffect, useState } from 'react';
import { Brain, HelpCircle, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ContentCard from '@/components/shared/ContentCard';
import AccordionSection from '@/components/shared/AccordionSection';
import ChecklistBlock from '@/components/shared/ChecklistBlock';
import ModuleNav from '@/components/shared/ModuleNav';
import { markModuleVisited } from '@/lib/progressStore';

function PensamentoVsAcao({ items }) {
  const [revealed, setRevealed] = useState({});
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="border border-border rounded-lg overflow-hidden">
          <div className="bg-destructive/5 px-4 py-3 flex items-start gap-3">
            <span className="text-xs font-semibold uppercase tracking-wide text-destructive mt-0.5 whitespace-nowrap">Pensamento:</span>
            <p className="text-sm text-foreground/80 italic">"{item.pensamento}"</p>
          </div>
          {revealed[i] ? (
            <div className="bg-green-50 px-4 py-3 flex items-start gap-3 animate-in fade-in duration-200">
              <span className="text-xs font-semibold uppercase tracking-wide text-green-700 mt-0.5 whitespace-nowrap">Ação:</span>
              <p className="text-sm text-foreground/80">{item.acao}</p>
            </div>
          ) : (
            <button
              onClick={() => setRevealed(prev => ({ ...prev, [i]: true }))}
              className="w-full px-4 py-2.5 text-xs font-medium text-accent hover:bg-accent/5 transition-colors flex items-center justify-center gap-1.5"
            >
              Ver ação mais inteligente <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

function ReflexaoGuiada() {
  const perguntas = [
    'Qual é o pior cenário real se eu tentar e não der certo?',
    'Se uma amiga me contasse que tem essa mesma dúvida, o que eu diria pra ela?',
    'O que eu perco se não tentar?',
    'A minha insegurança está baseada em fatos ou em suposições?',
    'Eu estou evitando isso por proteção real ou por medo de desconforto?',
  ];
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});

  return (
    <ContentCard title="Exercício de reflexão guiada" icon={HelpCircle} className="mb-8">
      <p className="text-sm text-muted-foreground mb-4">
        Responda mentalmente ou anote. Não pule — cada pergunta tem um propósito.
      </p>
      <div className="bg-muted/50 rounded-lg p-5 mb-4">
        <p className="text-sm font-medium text-foreground mb-1">Pergunta {current + 1} de {perguntas.length}</p>
        <p className="text-base text-foreground leading-relaxed">{perguntas[current]}</p>
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={current === 0}
          onClick={() => setCurrent(prev => prev - 1)}
        >
          Anterior
        </Button>
        <Button
          size="sm"
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
          disabled={current === perguntas.length - 1}
          onClick={() => setCurrent(prev => prev + 1)}
        >
          Próxima
        </Button>
      </div>
    </ContentCard>
  );
}

export default function Medo() {
  useEffect(() => { markModuleVisited('medo'); }, []);

  const temas = [
    {
      title: '"Acho que isso não é pra mim"',
      content: (
        <div className="space-y-2">
          <p>Esse pensamento aparece quando você compara onde está com onde acha que deveria estar. Mas é uma comparação injusta — porque você está comparando seu interior confuso com o exterior polido dos outros. Ninguém que você admira começou sabendo. Eles começaram se sentindo exatamente como você se sente agora.</p>
          <p>O perigo desse pensamento é que ele parece uma conclusão, mas é uma desistência antecipada. Você não tem informação suficiente para afirmar que "não é pra você" — porque você ainda não tentou de verdade.</p>
        </div>
      )
    },
    {
      title: 'Medo de errar',
      content: (
        <div className="space-y-2">
          <p>Errar no começo é esperado. Literalmente. Nenhum gestor razoável espera que alguém novo não erre. O que importa é como você reage ao erro: assume, corrige, aprende — ou esconde, justifica, repete?</p>
          <p>O erro que te atrapalha não é o técnico. É o comportamental: evitar tarefas por medo de errar, não perguntar para não parecer incapaz, não tentar porque "e se der errado?". Isso trava seu crescimento mais do que qualquer erro técnico.</p>
        </div>
      )
    },
    {
      title: 'Medo de parecer burra',
      content: (
        <div className="space-y-2">
          <p>Perguntar não te faz parecer burra. Sabe o que faz? Fingir que entendeu, executar errado e ter que refazer. Quem pergunta com qualidade ("Entendi que preciso fazer X, mas tenho dúvida sobre Y — pode me explicar?") mostra raciocínio, não ignorância.</p>
          <p>O medo de parecer burra te faz parecer algo pior: desinteressada. Porque você para de perguntar, para de participar e começa a se esconder. E quem se esconde não é lembrada.</p>
        </div>
      )
    },
    {
      title: 'Comparação com outras pessoas',
      content: (
        <div className="space-y-2">
          <p>Comparação é inevitável. Mas quando ela vira paralisia, deixa de ser observação e vira autodestruição. Você não sabe o que aquela pessoa já viveu, quantas vezes ela fracassou, quanto apoio ela teve. Você está comparando sua jornada inteira com um recorte da vida de outra pessoa.</p>
          <p>Comparação útil: "O que essa pessoa fez que eu posso aprender?" Comparação destrutiva: "Essa pessoa é melhor que eu, nunca vou chegar lá."</p>
        </div>
      )
    },
    {
      title: 'Paralisia por insegurança',
      content: (
        <div className="space-y-2">
          <p>A paralisia funciona assim: você pensa em fazer algo → imagina tudo que pode dar errado → sente ansiedade → decide esperar "o momento certo" → o momento nunca chega → você não faz nada → se sente mal por não ter feito → e o ciclo recomeça.</p>
          <p>A saída não é esperar a confiança chegar. É agir antes da confiança. A confiança vem depois da ação, não antes. Cada pequena ação que você completa — mesmo com medo — reduz o poder da paralisia.</p>
        </div>
      )
    },
  ];

  const pensamentosVsAcoes = [
    { pensamento: 'Eu não sou boa o suficiente para essa vaga.', acao: 'Eu ainda não sei se sou ou não. Vou me candidatar e deixar que o processo me avalie. Minha opinião sobre mim mesma não é o critério.' },
    { pensamento: 'Todo mundo já sabe mais do que eu.', acao: 'Algumas pessoas sabem mais em algumas áreas. Mas eu sei coisas que elas não sabem. Minha experiência é diferente, não inferior.' },
    { pensamento: 'Se eu errar, vão me demitir.', acao: 'Erros fazem parte do aprendizado. Vou focar em aprender rápido, perguntar quando tiver dúvida e assumir responsabilidade quando errar.' },
    { pensamento: 'Não adianta tentar, eu sempre desisto.', acao: 'Eu desisti antes porque não tinha estrutura. Agora estou construindo essa estrutura. A próxima tentativa será diferente porque eu estou diferente.' },
    { pensamento: 'Preciso estar 100% pronta antes de começar.', acao: 'Ninguém começa 100% pronto. Começo com o que tenho e melhoro ao longo do caminho. Esperar perfeição é outra forma de paralisar.' },
  ];

  const checklist = [
    'Identifiquei um pensamento limitante que tive esta semana',
    'Substituí mentalmente esse pensamento por uma ação concreta',
    'Fiz algo que me dava medo, mesmo que pequeno',
    'Respondi às perguntas de reflexão com honestidade',
    'Não desisti de algo antes de tentar',
    'Reconheci um momento de autossabotagem e escolhi agir diferente',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={Brain}
        title="Medo, Insegurança e Autossabotagem"
        subtitle="Este módulo não é para te motivar. É para te ajudar a reconhecer quando sua própria mente está construindo muros que não existem — e te dar ferramentas para atravessá-los."
      />

      <ContentCard variant="dark" className="mb-8">
        <p className="text-sm text-primary-foreground/90 leading-relaxed">
          Insegurança não é fraqueza. É uma resposta natural de quem está diante de algo novo. O problema começa 
          quando ela deixa de ser um sinal e vira uma sentença. Quando você para de interpretar a insegurança como 
          "tenho medo porque é novo" e começa a interpretar como "tenho medo porque sou incapaz" — aí ela te controla.
        </p>
      </ContentCard>

      {/* Temas */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-4">Entendendo o que está acontecendo na sua cabeça</h2>
        <AccordionSection items={temas} defaultOpen="item-0" />
      </section>

      {/* Reflexão */}
      <ReflexaoGuiada />

      {/* Pensamento vs Ação */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold text-foreground">Pensamento limitante vs. ação inteligente</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-5">
          Cada pensamento limitante pode ser confrontado com uma ação baseada em realidade. Clique para revelar.
        </p>
        <PensamentoVsAcao items={pensamentosVsAcoes} />
      </section>

      {/* Ações para quebrar paralisia */}
      <ContentCard title="Ações concretas para quebrar a paralisia" icon={ArrowRight} className="mb-8">
        <ol className="space-y-3 mt-2 text-sm text-muted-foreground">
          <li><strong className="text-foreground">1. Regra dos 2 minutos:</strong> Se uma tarefa pode ser feita em 2 minutos, faça agora. Não pense, não planeje, faça. Isso cria momentum.</li>
          <li><strong className="text-foreground">2. Comece pelo mais fácil:</strong> Se uma lista te paralisa, comece pelo item mais simples. Conclusão gera confiança.</li>
          <li><strong className="text-foreground">3. Defina 1 ação por dia:</strong> Não 10. Uma. Pode ser pesquisar uma vaga, reescrever uma frase do currículo, enviar uma mensagem. Uma ação por dia em 30 dias são 30 passos.</li>
          <li><strong className="text-foreground">4. Conte pra alguém:</strong> Mas alguém que te apoie de verdade. Não alguém que vai te desanimar ou minimizar.</li>
          <li><strong className="text-foreground">5. Registre:</strong> Anote o que você fez, mesmo que pareça pouco. Em semanas, você vai perceber que fez mais do que imaginou.</li>
        </ol>
      </ContentCard>

      <ChecklistBlock
        moduleId="medo"
        title="Checklist de enfrentamento"
        items={checklist}
      />

      <ModuleNav currentModuleId="medo" />
    </div>
  );
}