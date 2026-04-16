import React, { useEffect } from 'react';
import { Map, Target, AlertTriangle, Lightbulb } from 'lucide-react';
import ModuleHeader from '@/components/shared/ModuleHeader';
import ContentCard from '@/components/shared/ContentCard';
import ChecklistBlock from '@/components/shared/ChecklistBlock';
import ModuleNav from '@/components/shared/ModuleNav';
import { markModuleVisited } from '@/lib/progressStore';

const etapas = [
  {
    titulo: 'Etapa 1: Autoavaliação honesta',
    objetivo: 'Entender com clareza o que você sabe, o que falta e onde quer chegar.',
    explicacao: 'Antes de agir, você precisa mapear. Quais são suas habilidades reais? O que já sabe fazer no trabalho atual? Quais áreas te interessam? O que te assusta e por quê? Sem essa clareza, você vai se candidatar a vagas aleatórias e se frustrar.',
    tarefas: ['Listar 5 habilidades que já pratica no trabalho', 'Listar 3 áreas que gostaria de explorar', 'Identificar 2 medos concretos sobre o mercado'],
    erroComum: 'Pular essa etapa e ir direto para "enviar currículo". Sem autoavaliação, você não sabe o que comunicar.',
    dica: 'Use o módulo Mapa de Perfil como base. Ele já fez parte desse trabalho por você.',
    checklistId: 'etapa1',
  },
  {
    titulo: 'Etapa 2: Organização do currículo',
    objetivo: 'Transformar sua experiência em um documento que comunique valor.',
    explicacao: 'Currículo não é lista de tarefas. É um documento de venda. Cada linha deve mostrar o que você fez e que resultado gerou. "Atendente" vira "Responsável por atendimento ao cliente com foco em qualidade e resolução". Veja o módulo sobre Experiência como Vantagem.',
    tarefas: ['Reescrever a descrição do cargo atual de forma estratégica', 'Adicionar competências reais, não genéricas', 'Revisar formatação e gramática', 'Pedir para alguém revisar'],
    erroComum: 'Currículo com "proativa, trabalho em equipe, comprometida" — isso todo mundo escreve. Seja específica.',
    dica: 'Formato limpo, máximo 1 página, sem foto (a menos que peçam), sem informações irrelevantes.',
    checklistId: 'etapa2',
  },
  {
    titulo: 'Etapa 3: Melhoria do LinkedIn',
    objetivo: 'Construir presença profissional digital.',
    explicacao: 'LinkedIn não é rede social de selfies. É sua vitrine profissional. Recrutadores vão te procurar lá. Título, resumo, experiência — tudo precisa comunicar clareza e posicionamento. Não precisa ser perfeito. Precisa ser intencional.',
    tarefas: ['Colocar título profissional claro (não "em busca de oportunidades")', 'Escrever resumo de 3-5 linhas sobre quem você é profissionalmente', 'Descrever sua experiência atual com resultados', 'Conectar-se com 10 profissionais da área que te interessa'],
    erroComum: 'Deixar o perfil vazio ou usar como se fosse Instagram. Ou pior: colocar "em busca de novas oportunidades" como título.',
    dica: 'Título sugerido: "Profissional de Atendimento e Qualidade | Em transição para [área desejada]".',
    checklistId: 'etapa3',
  },
  {
    titulo: 'Etapa 4: Rotina mínima de estudo',
    objetivo: 'Criar hábito de aprendizado consistente, mesmo que simples.',
    explicacao: 'Não precisa estudar 4 horas por dia. Precisa de 30 minutos consistentes, focados no que importa para a área que escolheu. Um curso gratuito, um artigo, uma prática. O importante é a regularidade, não a intensidade.',
    tarefas: ['Definir 1 área de estudo alinhada à trilha escolhida', 'Separar 30 minutos diários fixos', 'Encontrar 1 curso ou material gratuito relevante', 'Anotar o que aprendeu ao final de cada semana'],
    erroComum: 'Estudar de tudo um pouco sem foco. Ou estudar muito uma semana e nada nas seguintes.',
    dica: 'Menos é mais. 30 minutos por dia durante 3 meses > 5 horas um dia e sumir por 2 semanas.',
    checklistId: 'etapa4',
  },
  {
    titulo: 'Etapa 5: Rotina de candidatura',
    objetivo: 'Aplicar de forma inteligente e consistente.',
    explicacao: 'Candidatar-se a 50 vagas por dia sem filtro é desperdício de energia. Melhor: 3-5 candidaturas por semana, bem direcionadas, com currículo adaptado à vaga e carta de apresentação quando possível.',
    tarefas: ['Definir 3 plataformas de vagas prioritárias', 'Criar alerta de vagas nas áreas escolhidas', 'Personalizar currículo/carta para cada candidatura', 'Registrar cada candidatura em uma planilha'],
    erroComum: 'Candidatar-se a qualquer coisa e desanimar por não ser chamada. Ou não se candidatar a nada por medo.',
    dica: 'Planilha simples: vaga | empresa | data | status. Isso te dá controle e reduz ansiedade.',
    checklistId: 'etapa5',
  },
  {
    titulo: 'Etapa 6: Treino de apresentação pessoal',
    objetivo: 'Saber falar sobre si mesma de forma clara e segura.',
    explicacao: 'Quando perguntarem "fale sobre você", você precisa ter uma resposta pronta — não decorada, mas estruturada. Quem sou, o que faço, o que busco. 30-60 segundos. Treinar isso reduz drasticamente a ansiedade em entrevistas.',
    tarefas: ['Escrever seu pitch pessoal (30-60 segundos)', 'Treinar em voz alta pelo menos 5 vezes', 'Gravar e ouvir', 'Pedir feedback a alguém de confiança'],
    erroComum: 'Não treinar e improvisar na hora. A ansiedade vence e a fala sai confusa.',
    dica: 'Estrutura: "[Nome]. Trabalho com [área] na [empresa]. Tenho experiência em [x] e busco [y]. Me interesso por [z]."',
    checklistId: 'etapa6',
  },
  {
    titulo: 'Etapa 7: Preparo para entrevistas',
    objetivo: 'Chegar preparada, não "na sorte".',
    explicacao: 'Entrevista é treino, não talento. Quem se prepara se sai melhor. Ponto. Use o Simulador de Entrevista da plataforma para praticar as perguntas mais comuns e entender o que recrutadores observam.',
    tarefas: ['Praticar 10 perguntas comuns de entrevista', 'Pesquisar sobre a empresa antes de qualquer entrevista', 'Preparar perguntas para fazer ao entrevistador', 'Escolher roupa profissional com antecedência'],
    erroComum: 'Ir "de cara limpa", sem saber nada sobre a empresa. Ou decorar respostas robotizadas.',
    dica: 'Leve anotações discretas se precisar. Mostre interesse genuíno. Faça perguntas inteligentes.',
    checklistId: 'etapa7',
  },
];

export default function PlanoEntrada() {
  useEffect(() => { markModuleVisited('plano-entrada'); }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <ModuleHeader
        icon={Map}
        title="Plano de Entrada no Mercado"
        subtitle="O passo a passo concreto para sair de onde você está e entrar no mercado com preparo e direção."
      />

      <ContentCard variant="dark" className="mb-10">
        <p className="text-sm text-primary-foreground/90 leading-relaxed">
          Este não é um plano genérico. Cada etapa foi pensada para alguém que já trabalha, tem experiência real 
          mas precisa organizá-la e direcioná-la. Não tente fazer tudo de uma vez. Avance uma etapa por vez, 
          marque o que já fez e volte quando precisar revisar.
        </p>
      </ContentCard>

      {/* Roadmap visual */}
      <div className="relative">
        {/* Linha vertical */}
        <div className="absolute left-4 md:left-5 top-0 bottom-0 w-0.5 bg-border" />

        <div className="space-y-8">
          {etapas.map((etapa, i) => (
            <div key={i} className="relative pl-12 md:pl-14">
              {/* Marcador */}
              <div className="absolute left-2 md:left-3 top-0 w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                <span className="text-[10px] font-bold text-accent-foreground">{i + 1}</span>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">{etapa.titulo}</h3>
                
                <ContentCard>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="font-semibold text-foreground">Objetivo: </span>
                      <span className="text-muted-foreground">{etapa.objetivo}</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{etapa.explicacao}</p>
                  </div>
                </ContentCard>

                <div className="grid sm:grid-cols-2 gap-3">
                  <ContentCard variant="alert" className="!p-4">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-destructive mb-1">Erro comum</p>
                        <p className="text-xs text-foreground/70 leading-relaxed">{etapa.erroComum}</p>
                      </div>
                    </div>
                  </ContentCard>
                  <ContentCard variant="accent" className="!p-4">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-accent mb-1">Dica prática</p>
                        <p className="text-xs text-foreground/70 leading-relaxed">{etapa.dica}</p>
                      </div>
                    </div>
                  </ContentCard>
                </div>

                <ChecklistBlock
                  moduleId={`plano-entrada-${etapa.checklistId}`}
                  items={etapa.tarefas}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <ModuleNav currentModuleId="plano-entrada" />
    </div>
  );
}