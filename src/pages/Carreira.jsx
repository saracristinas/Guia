import React, { useEffect, useState } from 'react';
import { Compass, Star, AlertTriangle, ArrowRight } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ContentCard from '@/components/shared/ContentCard';
import ModuleNav from '@/components/shared/ModuleNav';
import { markModuleVisited } from '@/lib/progressStore';

const trilhas = [
  {
    id: 'atendimento',
    nome: 'Atendimento Profissional',
    aderencia: 85,
    oQueE: 'Área responsável pelo contato direto com clientes, resolução de demandas e construção de relacionamento. Vai além de "atender telefone" — envolve estratégia de comunicação, gestão de conflitos e representação da empresa.',
    porQueCombina: 'Você já atende. Já lida com pessoas, pressão e rotina. A diferença entre ser atendente e ser profissional de atendimento é a consciência do que você faz e a qualidade com que faz.',
    jaTemQueAjuda: ['Experiência real com clientes', 'Familiaridade com rotina operacional', 'Capacidade de lidar com demandas simultâneas'],
    precisaDesenvolver: ['Comunicação mais estruturada', 'Gestão emocional em conflitos', 'Visão estratégica do atendimento'],
    passosIniciais: ['Estudar frameworks de atendimento (ex: escuta ativa, rapport)', 'Documentar seus melhores atendimentos', 'Pedir feedback estruturado ao líder'],
    risco: 'Ficar na zona de conforto, fazendo só o básico sem buscar evolução técnica.',
  },
  {
    id: 'suporte',
    nome: 'Suporte Técnico / Help Desk',
    aderencia: 75,
    oQueE: 'Área que resolve problemas técnicos de usuários ou clientes, seguindo processos e documentações. Exige paciência, raciocínio lógico e capacidade de traduzir linguagem técnica para leigos.',
    porQueCombina: 'Sua experiência com atendimento te dá a base. Sua capacidade de observação e seu interesse por tecnologia facilitam a transição.',
    jaTemQueAjuda: ['Base em atendimento ao público', 'Paciência e empatia', 'Interesse por tecnologia'],
    precisaDesenvolver: ['Conhecimentos básicos de TI', 'Familiaridade com ferramentas de chamados', 'Linguagem técnica acessível'],
    passosIniciais: ['Fazer curso básico de informática/redes', 'Aprender a usar sistemas de tickets', 'Praticar resolução de problemas com lógica'],
    risco: 'Entrar sem preparo técnico mínimo e se frustrar com a complexidade inicial.',
  },
  {
    id: 'customer-success',
    nome: 'Customer Success',
    aderencia: 70,
    oQueE: 'Área que garante que clientes tenham sucesso usando o produto ou serviço da empresa. Envolve acompanhamento, métricas, relacionamento e visão estratégica do cliente.',
    porQueCombina: 'Você já entende o lado do cliente. Sua experiência com monitoria te dá olhar analítico. Customer Success valoriza quem sabe ouvir e observar.',
    jaTemQueAjuda: ['Experiência com atendimento', 'Visão de qualidade', 'Capacidade de observação'],
    precisaDesenvolver: ['Pensamento analítico com métricas', 'Comunicação consultiva', 'Visão de negócio'],
    passosIniciais: ['Estudar o que é CS e suas métricas básicas', 'Acompanhar conteúdo de profissionais da área', 'Praticar análise de jornada do cliente'],
    risco: 'Área que exige maturidade comunicativa. Se a comunicação não evoluir, pode ser frustrante.',
  },
  {
    id: 'qualidade',
    nome: 'Qualidade / QA',
    aderencia: 80,
    oQueE: 'Área que garante que processos, produtos ou serviços estejam dentro dos padrões definidos. Envolve análise, testes, documentação e melhoria contínua.',
    porQueCombina: 'Você já monitora qualidade. Já olha para processos com senso crítico. Isso é a essência do QA — seja em software, atendimento ou operações.',
    jaTemQueAjuda: ['Experiência real com monitoria de qualidade', 'Olhar analítico', 'Atenção a padrões'],
    precisaDesenvolver: ['Documentação formal', 'Ferramentas de QA', 'Pensamento sistemático de teste'],
    passosIniciais: ['Estudar conceitos básicos de QA', 'Criar checklists de qualidade para processos atuais', 'Aprender a documentar não-conformidades'],
    risco: 'Área que pode ser solitária. Se não tiver boa comunicação com equipe, pode se isolar.',
  },
  {
    id: 'administrativo',
    nome: 'Área Administrativa',
    aderencia: 65,
    oQueE: 'Área que envolve organização de processos internos, documentação, controle e apoio às operações da empresa.',
    porQueCombina: 'Se você é organizada e observadora, o administrativo pode ser uma porta de entrada segura. Permite aprender o funcionamento geral da empresa.',
    jaTemQueAjuda: ['Familiaridade com rotina corporativa', 'Organização básica', 'Contato com processos'],
    precisaDesenvolver: ['Excel/planilhas', 'Organização documental', 'Comunicação escrita formal'],
    passosIniciais: ['Aprender Excel básico e intermediário', 'Estudar organização de arquivos e documentos', 'Praticar comunicação escrita profissional'],
    risco: 'Pode parecer "genérica" se não for usada como trampolim para especialização.',
  },
  {
    id: 'tech',
    nome: 'Estágio em Tecnologia',
    aderencia: 55,
    oQueE: 'Entrada no mundo da tecnologia através de funções juniores como testes, documentação, suporte técnico ou desenvolvimento assistido.',
    porQueCombina: 'Seu interesse por universo geek pode ser um indicador de afinidade. Mas tecnologia exige estudo consistente e tolerância à frustração.',
    jaTemQueAjuda: ['Interesse pelo universo digital', 'Capacidade de aprendizado', 'Contato com ferramentas digitais'],
    precisaDesenvolver: ['Lógica de programação', 'Ferramentas técnicas básicas', 'Disciplina de estudo consistente'],
    passosIniciais: ['Testar lógica de programação com exercícios simples', 'Fazer curso introdutório gratuito', 'Avaliar honestamente se há disposição para estudo técnico contínuo'],
    risco: 'Entrar por empolgação sem disciplina de estudo pode gerar frustração e reforçar a autossabotagem.',
  },
];

function AderenciaBadge({ value }) {
  const color = value >= 80 ? 'bg-green-100 text-green-800' : value >= 65 ? 'bg-amber-100 text-amber-800' : 'bg-orange-100 text-orange-800';
  return <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${color}`}>{value}% aderência</span>;
}

export default function Carreira() {
  useEffect(() => { markModuleVisited('carreira'); }, []);
  const [selected, setSelected] = useState('atendimento');

  const trilha = trilhas.find(t => t.id === selected);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={Compass}
        title="Direcionamento de Carreira"
        subtitle="Caminhos profissionais que combinam com o seu perfil atual. Não são promessas — são análises baseadas no que você já tem e no que precisa construir."
      />

      <ContentCard variant="accent" className="mb-8">
        <p className="text-sm text-foreground/80 leading-relaxed">
          Nenhuma dessas trilhas é a "certa" para sempre. O objetivo aqui é te mostrar quais caminhos são mais 
          realistas considerando onde você está agora, o que já sabe fazer e o que está disposta a aprender. 
          A escolha mais inteligente nem sempre é a mais empolgante — às vezes é a mais estratégica.
        </p>
      </ContentCard>

      {/* Seletor de trilhas */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-foreground mb-3">Selecione uma trilha para explorar:</h3>
        <div className="flex flex-wrap gap-2">
          {trilhas.map(t => (
            <button
              key={t.id}
              onClick={() => setSelected(t.id)}
              className={`px-3 py-2 rounded-lg text-sm transition-all border ${
                selected === t.id
                  ? 'bg-accent text-accent-foreground border-accent'
                  : 'bg-card border-border text-foreground/70 hover:border-accent/40'
              }`}
            >
              {t.nome}
            </button>
          ))}
        </div>
      </div>

      {/* Detalhe da trilha */}
      {trilha && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="text-xl font-display font-bold text-foreground">{trilha.nome}</h2>
            <AderenciaBadge value={trilha.aderencia} />
          </div>

          <ContentCard title="O que é essa área">
            <p className="text-sm text-muted-foreground leading-relaxed">{trilha.oQueE}</p>
          </ContentCard>

          <ContentCard title="Por que pode combinar com você" icon={Star}>
            <p className="text-sm text-muted-foreground leading-relaxed">{trilha.porQueCombina}</p>
          </ContentCard>

          <div className="grid sm:grid-cols-2 gap-4">
            <ContentCard variant="success" title="O que você já tem">
              <ul className="space-y-2 mt-1">
                {trilha.jaTemQueAjuda.map((item, i) => (
                  <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">•</span>{item}
                  </li>
                ))}
              </ul>
            </ContentCard>
            <ContentCard variant="accent" title="O que precisa desenvolver">
              <ul className="space-y-2 mt-1">
                {trilha.precisaDesenvolver.map((item, i) => (
                  <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                    <span className="text-accent mt-0.5">•</span>{item}
                  </li>
                ))}
              </ul>
            </ContentCard>
          </div>

          <ContentCard title="Primeiros passos realistas" icon={ArrowRight}>
            <ol className="space-y-2 mt-1">
              {trilha.passosIniciais.map((item, i) => (
                <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="font-semibold text-foreground">{i + 1}.</span>{item}
                </li>
              ))}
            </ol>
          </ContentCard>

          <ContentCard variant="alert" title="Risco de entrar sem preparo" icon={AlertTriangle}>
            <p className="text-sm text-foreground/80 leading-relaxed">{trilha.risco}</p>
          </ContentCard>
        </div>
      )}

      {/* Tabela comparativa */}
      <div className="mt-10">
        <h3 className="text-lg font-semibold text-foreground mb-4">Comparativo rápido</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
            <thead className="bg-muted">
              <tr>
                <th className="text-left p-3 font-medium">Trilha</th>
                <th className="text-center p-3 font-medium">Aderência</th>
                <th className="text-left p-3 font-medium hidden md:table-cell">Principal vantagem</th>
              </tr>
            </thead>
            <tbody>
              {trilhas.map((t, i) => (
                <tr key={t.id} className={i % 2 === 0 ? 'bg-card' : 'bg-muted/30'}>
                  <td className="p-3 font-medium">{t.nome}</td>
                  <td className="p-3 text-center"><AderenciaBadge value={t.aderencia} /></td>
                  <td className="p-3 text-muted-foreground hidden md:table-cell">{t.jaTemQueAjuda[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ModuleNav currentModuleId="carreira" />
    </div>
  );
}