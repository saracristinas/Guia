import React, { useEffect, useState } from 'react';
import { MessageCircle, Eye, ChevronDown, ChevronUp, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ContentCard from '@/components/shared/ContentCard';
import ChecklistBlock from '@/components/shared/ChecklistBlock';
import ModuleNav from '@/components/shared/ModuleNav';
import { markModuleVisited } from '@/lib/progressStore';

const perguntas = [
  {
    pergunta: 'Fale sobre você.',
    observam: 'Clareza, autoconhecimento, capacidade de síntese. Não querem sua biografia — querem saber quem você é profissionalmente.',
    respostaRuim: '\"Ah, meu nome é [nome], tenho [idade] anos, sou de [cidade], gosto de ler, sou tímida mas me esforço...\"',
    porQueRuim: 'Mistura vida pessoal com profissional, não transmite posicionamento e soa como alguém que não se preparou.',
    respostaMelhor: '\"Trabalho atualmente na área de atendimento e qualidade na Contex. Minha experiência envolve comunicação direta com clientes e análise de padrões de desempenho. Busco uma oportunidade para aplicar essas competências em [área de interesse] e continuar me desenvolvendo.\"',
    estrutura: 'Quem sou profissionalmente → O que faço → O que busco. Máximo 60 segundos.',
    dica: 'Treine em voz alta. Grave e ouça. Refine até parecer natural.',
  },
  {
    pergunta: 'Por que quer essa vaga?',
    observam: 'Se você pesquisou sobre a empresa, se tem motivação real, se o interesse é genuíno.',
    respostaRuim: '\"Porque preciso de um emprego e vi que vocês estão contratando.\"',
    porQueRuim: 'Demonstra desespero e falta de interesse específico pela empresa. Qualquer vaga serviria.',
    respostaMelhor: '\"Vi que a empresa atua com [área] e isso me interessa porque se conecta com minha experiência em [competência]. Acredito que posso contribuir com [habilidade] e, ao mesmo tempo, aprender com a equipe.\"',
    estrutura: 'O que sei sobre a empresa → Por que isso me atrai → O que posso contribuir.',
    dica: 'Sempre pesquise sobre a empresa antes. Mesmo 10 minutos de pesquisa fazem diferença.',
  },
  {
    pergunta: 'Quais são seus pontos fortes?',
    observam: 'Autoconhecimento, honestidade, e se os pontos mencionados são relevantes para a vaga.',
    respostaRuim: '\"Sou proativa, trabalho em equipe e sou comprometida.\"',
    porQueRuim: 'Genérico demais. Todo candidato diz isso. Não diferencia em nada.',
    respostaMelhor: '\"Tenho facilidade para observar processos e identificar pontos de melhoria — isso se desenvolveu na monitoria de qualidade. Também lido bem com rotina e pressão, por conta da experiência diária com atendimento ao cliente.\"',
    estrutura: 'Ponto forte concreto → De onde veio (experiência real) → Como se aplica.',
    dica: 'Use exemplos reais. Ponto forte sem exemplo é só adjetivo.',
  },
  {
    pergunta: 'Quais pontos você precisa melhorar?',
    observam: 'Maturidade, autocrítica e se há disposição para evolução.',
    respostaRuim: '\"Sou perfeccionista\" ou \"Trabalho demais.\"',
    porQueRuim: 'Disfarçar qualidade como defeito é uma resposta clichê que recrutadores identificam imediatamente.',
    respostaMelhor: '\"Estou trabalhando para me comunicar com mais estrutura em contextos profissionais. Percebi que tenho o conteúdo, mas preciso organizar melhor como apresento minhas ideias. Tenho praticado e estudado sobre isso.\"',
    estrutura: 'Ponto real → Consciência sobre ele → O que está fazendo para melhorar.',
    dica: 'Admitir algo real e mostrar ação é muito mais maduro que fingir perfeição.',
  },
  {
    pergunta: 'Como você lida com erro?',
    observam: 'Responsabilidade, maturidade, capacidade de aprendizado.',
    respostaRuim: '\"Fico muito nervosa e tento consertar rápido.\"',
    porQueRuim: 'Soa reativo e emocional. Não mostra processo de reflexão.',
    respostaMelhor: '\"Quando percebo que errei, primeiro assumo a responsabilidade. Depois busco entender o que causou o erro e como evitá-lo no futuro. Acredito que errar faz parte, mas repetir o mesmo erro sem aprender é escolha.\"',
    estrutura: 'Como reage → O que faz para corrigir → O que aprende.',
    dica: 'Se tiver um exemplo real de erro que gerou aprendizado, use. É mais convincente.',
  },
  {
    pergunta: 'O que você faz quando não sabe algo?',
    observam: 'Se busca solução, se tem autonomia, se pede ajuda de forma inteligente.',
    respostaRuim: '\"Peço ajuda para alguém.\"',
    porQueRuim: 'Passivo demais. Não mostra esforço próprio.',
    respostaMelhor: '\"Primeiro tento entender por conta própria — pesquiso, reviso o que já sei sobre o assunto. Se ainda não conseguir, peço orientação para alguém da equipe, explicando o que já tentei. Gosto de aprender e prefiro chegar com dúvidas específicas do que perguntas vagas.\"',
    estrutura: 'Tentativa própria → Busca de ajuda com contexto → Disposição para aprender.',
    dica: 'Essa resposta mostra autonomia com humildade. É o que gestores procuram.',
  },
  {
    pergunta: 'Como foi sua experiência no trabalho atual?',
    observam: 'Como você descreve sua vivência — com ressentimento, com clareza, com consciência de valor.',
    respostaRuim: '\"É atendimento, né. Basicamente atendo ligação e monitoro qualidade.\"',
    porQueRuim: 'Minimiza a experiência. Não traduz em valor.',
    respostaMelhor: '\"Na Contex, atuo em atendimento ao cliente e monitoria de qualidade. Isso me deu experiência prática em comunicação sob pressão, análise de padrões e melhoria de processos. Também aprendi sobre rotina corporativa e trabalho em equipe.\"',
    estrutura: 'O que faz → O que desenvolveu → O que aprendeu.',
    dica: 'Use o módulo \"Experiência como Vantagem\" para preparar essa resposta.',
  },
  {
    pergunta: 'Como você lida com pressão?',
    observam: 'Resiliência, organização emocional, capacidade de manter desempenho.',
    respostaRuim: '\"Ah, fico nervosa mas tento dar conta.\"',
    porQueRuim: 'Vago e inseguro. Não mostra estratégia.',
    respostaMelhor: '\"Pressão faz parte de qualquer rotina profissional. Procuro manter o foco na tarefa imediata, priorizar o que é mais urgente e pedir apoio quando necessário. No atendimento, lido com pressão diariamente e aprendi a separar urgência de ansiedade.\"',
    estrutura: 'Reconhece a pressão como normal → Mostra estratégia prática → Dá exemplo.',
    dica: 'Não diga \"lido bem com pressão\". Mostre como. Com exemplo.',
  },
  {
    pergunta: 'Onde quer chegar profissionalmente?',
    observam: 'Se tem direção, se é realista, se demonstra ambição saudável.',
    respostaRuim: '\"Quero crescer na empresa\" ou \"Não sei ainda.\"',
    porQueRuim: 'Genérico ou sem direção. Nenhum dos dois inspira confiança.',
    respostaMelhor: '\"No curto prazo, quero consolidar minha experiência em [área] e desenvolver competências mais técnicas. No médio prazo, gostaria de assumir responsabilidades maiores na área de [interesse]. Meu foco agora é aprender com consistência.\"',
    estrutura: 'Curto prazo → Médio prazo → Foco atual.',
    dica: 'Não prometa o que não pode cumprir. Seja honesta e mostre que está construindo algo.',
  },
];

function PerguntaCard({ data }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-muted/50 transition-colors"
      >
        <span className="font-medium text-foreground text-sm pr-4">{data.pergunta}</span>
        {expanded ? <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />}
      </button>
      {expanded && (
        <div className="px-5 pb-5 space-y-4 animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="flex items-start gap-2 bg-muted/50 rounded-lg p-3">
            <Eye className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">O que recrutadores observam</p>
              <p className="text-sm text-foreground/80">{data.observam}</p>
            </div>
          </div>

          <div className="bg-destructive/5 border border-destructive/15 rounded-lg p-3">
            <p className="text-xs font-semibold text-destructive uppercase tracking-wide mb-1">Resposta ruim</p>
            <p className="text-sm text-foreground/70 italic mb-2">"{data.respostaRuim}"</p>
            <p className="text-xs text-foreground/60"><strong>Por quê:</strong> {data.porQueRuim}</p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <p className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-1">Resposta melhor</p>
            <p className="text-sm text-foreground/80 italic">"{data.respostaMelhor}"</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-card border border-border rounded-lg p-3">
              <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-1">Estrutura recomendada</p>
              <p className="text-sm text-muted-foreground">{data.estrutura}</p>
            </div>
            <div className="bg-accent/5 border border-accent/20 rounded-lg p-3">
              <div className="flex items-start gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">Dica</p>
                  <p className="text-sm text-foreground/70">{data.dica}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Entrevista() {
  useEffect(() => { markModuleVisited('entrevista'); }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={MessageCircle}
        title="Simulador de Entrevista"
        subtitle="Pratique as perguntas mais comuns, entenda o que recrutadores observam e prepare respostas com estrutura e segurança."
      />

      <ContentCard variant="dark" className="mb-8">
        <p className="text-sm text-primary-foreground/90 leading-relaxed">
          Entrevista não é talento — é treino. Quem se prepara responde melhor, sente menos ansiedade e transmite 
          mais confiança. Clique em cada pergunta para ver a análise completa: o que observam, resposta ruim, 
          resposta melhor, estrutura e dica prática.
        </p>
      </ContentCard>

      <div className="space-y-3 mb-10">
        {perguntas.map((p, i) => (
          <PerguntaCard key={i} data={p} />
        ))}
      </div>

      <ChecklistBlock
        moduleId="entrevista"
        title="Checklist de preparação para entrevista"
        items={[
          'Escrevi e pratiquei meu pitch pessoal (\"fale sobre você\")',
          'Pesquisei sobre a empresa antes de simular',
          'Pratiquei pelo menos 5 perguntas em voz alta',
          'Identifiquei um ponto fraco real e preparei como falar dele',
          'Preparei perguntas inteligentes para fazer ao entrevistador',
          'Gravei e ouvi pelo menos uma resposta minha',
        ]}
      />

      <ModuleNav currentModuleId="entrevista" />
    </div>
  );
}
