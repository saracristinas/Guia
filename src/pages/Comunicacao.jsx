import React, { useEffect } from 'react';
import { MessageSquare, AlertCircle, Lightbulb } from 'lucide-react';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ContentCard from '@/components/shared/ContentCard';
import ComparisonBlock from '@/components/shared/ComparisonBlock';
import AccordionSection from '@/components/shared/AccordionSection';
import ChecklistBlock from '@/components/shared/ChecklistBlock';
import ModuleNav from '@/components/shared/ModuleNav';
import { markModuleVisited } from '@/lib/progressStore';

export default function Comunicacao() {
  useEffect(() => { markModuleVisited('comunicacao'); }, []);

  const comparacoes = [
    {
      bad: '"Oi, então, tipo, eu queria saber se tem como, sei lá, eu fazer aquele negócio que a gente tava falando..."',
      good: '"Oi, [nome]. Sobre a demanda que conversamos ontem: posso começar a executar hoje? Preciso de alguma confirmação antes?"'
    },
    {
      bad: '"Não sei se tô certa, mas acho que talvez o problema pode ser aquilo lá... sei lá."',
      good: '"Identifiquei uma possível causa para o problema: [x]. Posso investigar com mais detalhe se fizer sentido."'
    },
    {
      bad: '"Desculpa incomodar, eu sei que você tá ocupado, mas é que eu tenho uma dúvida boba..."',
      good: '"[Nome], quando puder, tenho uma dúvida sobre [assunto]. Pode me orientar?"'
    },
    {
      bad: '"Gente, vocês viram o que aconteceu? Fulano fez aquilo de novo, que coisa, né?"',
      good: '[Silêncio estratégico. Não comentar sobre colegas com outros colegas. Se for relevante, levar ao gestor com fatos.]'
    },
    {
      bad: '"Eu não sei fazer isso, nunca fiz, não vou conseguir..."',
      good: '"Ainda não tenho experiência com isso, mas posso pesquisar e trazer uma proposta. Alguém pode me dar um direcionamento inicial?"'
    },
  ];

  const mensagensComparacao = [
    {
      bad: 'oi chefe, tudo bem? desculpa mandar msg, é que eu queria saber se vc pode me dizer oq eu tenho que fazer naquele relatório pq eu não entendi muito bem e não quero fazer errado hehe',
      good: 'Bom dia, [nome]. Sobre o relatório solicitado: poderia me confirmar o escopo e o prazo de entrega? Quero garantir que entregue dentro do esperado.'
    },
    {
      bad: 'oi pessoal!! alguém sabe como faz aquele negócio?? tô perdida kkk',
      good: 'Olá, equipe. Alguém pode me indicar o procedimento para [tarefa específica]? Verifiquei o material disponível, mas não encontrei orientação sobre esse ponto.'
    },
  ];

  const topicos = [
    {
      title: 'Diferença entre falar muito e comunicar bem',
      content: 'Falar muito é emitir palavras. Comunicar bem é transmitir a mensagem certa, para a pessoa certa, no momento certo, com a quantidade certa de informação. No trabalho, quem fala demais sem dizer nada perde credibilidade. Quem fala pouco mas com clareza ganha respeito. Comunicação profissional não é sobre volume — é sobre precisão.'
    },
    {
      title: 'Escuta ativa: ouvir de verdade antes de responder',
      content: 'Escuta ativa é prestar atenção no que a outra pessoa está dizendo sem já estar formulando sua resposta. No trabalho, isso significa: não interromper, anotar pontos importantes, confirmar o que entendeu antes de agir. A maioria dos erros profissionais começa com alguém que ouviu pela metade.'
    },
    {
      title: 'Como se apresentar profissionalmente',
      content: 'Quando alguém te perguntar "o que você faz", não diga "ah, eu trabalho lá na Contex, faço atendimento, essas coisas". Diga: "Atuo na área de atendimento e monitoria de qualidade na Contex. Meu trabalho envolve acompanhar padrões de serviço e interação com clientes." Percebe a diferença? A mesma realidade, descrita com consciência, muda como você é percebida.'
    },
    {
      title: 'Como responder perguntas com segurança',
      content: 'Estrutura simples: (1) Confirme que entendeu a pergunta. (2) Responda de forma direta. (3) Complemente se necessário. Não comece com "então", "tipo", "sei lá". Se não souber: "Não tenho essa informação agora, mas posso verificar e retornar." Isso é mais profissional do que inventar ou gaguejar.'
    },
    {
      title: 'Como pedir ajuda sem parecer passiva',
      content: 'Pedir ajuda é sinal de inteligência, não de fraqueza. Mas a forma importa. "Não sei nada disso" é passivo. "Já verifiquei X e Y, mas ainda tenho dúvida sobre Z — pode me orientar?" é proativo. A diferença é mostrar que você tentou antes de perguntar.'
    },
    {
      title: 'Como falar com gestores',
      content: 'Gestores geralmente têm pouco tempo. Seja objetiva, vá direto ao ponto e termine com uma pergunta clara ou uma sugestão. Não enrole. Não se desculpe por existir. Chegue com: contexto breve → situação → sua dúvida ou proposta.'
    },
    {
      title: 'Como organizar o pensamento antes de falar',
      content: 'Antes de falar, pergunte a si mesma: "O que exatamente eu quero comunicar?" Se não conseguir responder em uma frase, você ainda não está pronta para falar. Anote se precisar. Organize em tópicos mentais: (1) contexto, (2) ponto principal, (3) ação necessária.'
    },
  ];

  const checklist = [
    'Pratiquei responder uma pergunta de forma direta e objetiva',
    'Reescrevi uma mensagem informal em tom profissional',
    'Usei escuta ativa em uma conversa (não interrompi, confirmei entendimento)',
    'Organizei meu pensamento antes de falar em uma reunião ou conversa importante',
    'Pedi ajuda mostrando o que já tentei resolver',
    'Me apresentei de forma clara e consciente para alguém',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={MessageSquare}
        title="Comunicação Profissional"
        subtitle="Comunicação não é só falar. É a ferramenta mais poderosa que você tem para ser percebida como alguém competente, confiável e madura. Este módulo é sobre aprender a usar essa ferramenta."
      />

      <ContentCard variant="accent" className="mb-8" icon={AlertCircle} title="Por que este módulo é tão importante">
        <p className="text-sm text-foreground/80 leading-relaxed">
          Você gosta de conversar, mas sente que não conversa "bem". Isso é mais comum do que parece — e mais 
          corrigível do que você imagina. O problema geralmente não é falta de capacidade, é falta de estrutura. 
          Conversa social e comunicação profissional são coisas diferentes. Aqui você vai aprender a diferença e 
          praticar a segunda.
        </p>
      </ContentCard>

      {/* Tópicos */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-4">Fundamentos da comunicação profissional</h2>
        <AccordionSection items={topicos} defaultOpen="item-0" />
      </section>

      {/* Comparações de falas */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold text-foreground">Falas no dia a dia: o que evitar e o que preferir</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-5">
          Compare as duas versões. A da esquerda é como muita gente fala no começo. A da direita é como você 
          pode falar com mais consciência — sem ser robótica, mas com mais clareza e postura.
        </p>
        <ComparisonBlock items={comparacoes} />
      </section>

      {/* Mensagens profissionais */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-4">Mensagens corporativas: antes e depois</h2>
        <p className="text-sm text-muted-foreground mb-5">
          Mensagens escritas no trabalho são um registro permanente de como você se comunica. Uma mensagem confusa 
          ou excessivamente informal pode criar impressão negativa. Veja como melhorar:
        </p>
        <ComparisonBlock items={mensagensComparacao} />
      </section>

      {/* Erros comuns */}
      <section className="mb-10">
        <ContentCard variant="alert" title="Erros comuns de quem é insegura" icon={AlertCircle}>
          <ul className="space-y-3 mt-2 text-sm text-foreground/80">
            <li><strong>Pedir desculpa por tudo:</strong> "Desculpa incomodar" antes de cada pergunta diminui sua presença. Substitua por "Quando puder, preciso de uma orientação sobre X."</li>
            <li><strong>Usar diminutivos:</strong> "Só uma dúvida pequena" sinaliza que você acha que não merece tempo. Sua dúvida é legítima. Trate-a assim.</li>
            <li><strong>Rir de nervoso:</strong> "Não sei direito hehe kk" em mensagens profissionais enfraquece o que você está dizendo.</li>
            <li><strong>Falar demais por ansiedade:</strong> Quando nervosa, a tendência é encher de palavras. Respire. Menos é mais.</li>
            <li><strong>Concordar com tudo por medo:</strong> Concordar sem entender não te protege — te expõe quando o erro aparece.</li>
          </ul>
        </ContentCard>
      </section>

      {/* Checklist */}
      <ChecklistBlock
        moduleId="comunicacao"
        title="Checklist de prática — comunicação profissional"
        items={checklist}
      />

      <ModuleNav currentModuleId="comunicacao" />
    </div>
  );
}
