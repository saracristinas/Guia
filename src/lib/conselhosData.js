const todasAsCategorias = [
  'Comunicação',
  'Trabalho e postura profissional',
  'Insegurança e autoconfiança',
  'Amizades e relações no trabalho',
  'Carreira e decisões',
  'Disciplina e rotina',
  'Aprendizado e evolução',
  'Erros comuns de iniciantes',
  'Networking',
  'Mentalidade profissional'
];

// ==================== BANCO DE CONSELHOS ====================

const conselhosPorCategoria = {
  'Comunicação': {
    básico: [
      'Fale menos, ouça mais. A maioria das pessoas comete o erro de querer provar que sabe algo em vez de entender o que o outro está tentando comunicar. Escuta ativa não é silêncio vazio — é você absorvendo, fazendo perguntas e demonstrando que compreendeu.',
      'Pause entre as frases. Quando você fala rápido demais por nervosismo, o outro perde o fio da meada. Respirar fundo entre pensamentos te deixa mais confiante e faz a outra pessoa acompanhar melhor.',
      'Não comece frases com "só". Isso diminui o que você vai falar. Se vai falar, fale com convicção. O "só" passa a mensagem de insegurança.',
      'Evite explicar suas palavras imediatamente. Se você disse algo e já começa a detalhar, você passa insegurança. Deixe sua fala fluir.',
      'Use nomes das pessoas quando fala com elas. Cria conexão e faz a pessoa sentir que você realmente está dialogando.',
      'Não fale no mesmo tom de quem está falando. Se alguém está agitado, abaixe o tom. Você não alimenta o clima que não quer.',
      'Evite "na verdade" quando contradiz. Parece que você está corrigindo de forma superior. Use "Acho que há outro ângulo para considerar...".',
      'Pergunte antes de sugerir. "Quer meu ponto de vista?" respeita autonomia.',
      'Não feche a frase com interrogação se é afirmação. Sua entonação deve combinar com o conteúdo.',
      'Quando alguém discorda, respire fundo antes de responder. Discordância não é desrespeito.',
      'Seu tom de voz em mensagens importa. "Tudo bem" e "Tudo bem 😊" são diferentes. Considere o ton que quer passar.',
      'Leia o email que escreveu antes de enviar. O custo de reler é zero, o custo de email ruim é reputação.',
      'Use pontos de pausa em apresentação. "Alguém quer perguntar?" Pausa dá tempo de processar.',
      'Envie emails proporcionais ao problema. Calibre a extensão.',
      'CC é comunicação de coletividade. BCC é comunicação de segredo. Entenda a diferença.',
      'Título de email importa. "Ação requerida até meio-dia" é melhor que "Assunto importante".',
      'Não peça desculpas compulsivamente. "Desculpa incomodar, mas..." vs "Tenho uma pergunta". A segunda é profissional.',
      'Quando não sabe a resposta em reunião, "Vou pesquisar e volto com você" é mais valioso que inventar.',
      'Durante apresentação, não leia slides. Slides são suporte, você é a apresentação.',
      'Sua primeira linha é crítica. Comece com algo que capture atenção.',
    ],
    intermediário: [
      'Comunique resultados, não processos. "Consegui reduzir em 30%" é mais impactante que detalhar etapas.',
      'Use a estrutura "situação, complicação, resolução" para contar histórias profissionais.',
      'Quando precisa reclamar, combine crítica com sugestão. Isso abre diálogo.',
      'Comunique incerteza sem parecer incompetente. "Não tenho certeza, mas baseado em X e Y, acredito que Z".',
      'Observe o padrão de fala da pessoa e adapte-se um pouco. Respeita o padrão de comunicação dela.',
      'Não repita o mesmo ponto com palavras diferentes. Mude de ângulo ou dê novo argumento.',
      'Comunique em off antes de comunicar em público. Avise em privado antes da reunião.',
      'Use silêncio estratégico. Depois de pergunta, fica em silêncio. A pessoa preenche o vazio.',
      'Processe o padrão de feedback, não a exceção. Se vários dizem a mesma coisa, há padrão.',
      'Cuidado com o "mas". "Você fez bem, MAS..." cancela o elogio. Use "e além disso".',
      'Dados vão primeiro. "Os resultados caíram 20%. Vemos que é por..." deixa espaço de diálogo.',
      'Aprenda a se repetir sem ser repetitiva. Use contextos diferentes para reforçar.',
      'Crítica sanduíche bem feita balanceia sem parecer manipuladora.',
      'Use exemplos concretos. "Quando você respondeu assim, parecia agressiva" é específico.',
      'Aprenda a comunicar "não" estratégico. Rejeição total é raro.',
      'Quando recebe elogio, recebe só. "Obrigada, trabalhei nisso" é bom. Não diminua.',
      'Feedback negativo é seu melhor professor se processar sem ofender.',
      'Responda emails em 24 horas. Reconhecer que recebeu já conta.',
      'Quando feliz com notícia, partilha. Quando brava, para, respira, redita depois.',
    ],
    avançado: [
      'Comunique através de dados quando quer remover emoção da equação.',
      'Negocie dentro da zona de conforto dela. Se prefere lógica, não abra com emoção.',
      'Identifique quando alguém é agressivo defensivamente. Responda com calma.',
      'Comunique expectativas em camadas. Mínimo, esperado, excepcional.',
      'Use reframing para desativar conflito.',
      'Cultura de reunião ruim cria indústria de horas perdidas. Proponha eficiência.',
      'Comunique através de story-telling em negociação. Narrativa convence.',
    ]
  },
  
  'Trabalho e postura profissional': {
    básico: [
      'Chegue cedo. Cinco minutos antes é o mínimo. Mostra respeito pelo tempo de quem está esperando.',
      'Aparência profissional: roupas limpas, cabelo arrumado, unhas cuidadas. Demonstra que você se respeita.',
      'Seu email deve ter assinatura com dados básicos. Sem assinatura parece desorganizado.',
      'Não recuse trabalho "pequeno". Toda tarefa é chance de mostrar responsabilidade.',
      'Mantenha seu espaço organizado. Não é perfeccionismo, é respeito pelos próprios padrões.',
      'Cumpra prazos. Você vira a pessoa que entrega. Confiabilidade é mais valiosa que velocidade.',
      'Quando comete erro, admita logo. Sua reputação de "pessoa que assume" é valiosa.',
      'Não fale mal de colegas em ambiente profissional. Fofoca viaja e volta te atingindo.',
      'Tire dúvidas cedo e públicas. Outros ficam gratos. Em particular depois passa falta de atenção.',
      'Seu silêncio em reunião é interpretado como concordância. Se discorda, fale ali.',
      'Seu espaço de trabalho reflete seu estado mental. Caos ao redor = caos na mente.',
      'Chegue com energia. Sua atitude é contagiosa.',
      'Não fale mal de clientes. Sempre volta e mina sua credibilidade.',
      'Seu computador é instrumento de trabalho. Desktop limpo, arquivos organizados.',
      'Quando pede aumento, leve documentação. Crescimento que trouxe, resultados, mercado.',
      'Dados salvos é proteção. Cloud backup, versões diferentes.',
      'Com deadline apertado, comunica cedo se vê problema. Aviso antecipado ajuda.',
      'Quando propõe algo que não funcionou, explica a diferença de contexto. Passado não define futuro.',
    ],
    intermediário: [
      'Diferença entre ocupada e produtiva. Ocupado é fazer muita coisa. Produtivo é resultado.',
      'Documente decisões e raciocínio. Futuro você agradeça e mostra pensamento estruturado.',
      'Recebe crítica em público? Agradeça ali e processa depois. Discutir piora.',
      'Saiba quando é o momento certo para apresentar ideia. Timing é tudo.',
      'Construa relacionamento com outros departamentos. Essas conexões viram suporte.',
      'Quando delegam, clarifica: quem precisa ser informado? Qual canal? Contexto cheio economiza.',
      'Tenha backup de backup. Documento importante? Dois lugares. Cópia offline + online.',
      'Delegação de tarefa importante? Clarifica expectativa no mesmo momento.',
      'Marque reuniões com propósito claro. Deixa gente preparada.',
      'Quando erra, ofereça solução junto. Mostra responsabilidade full circle.',
      'Documente seu trabalho para que outro entenda fazer. Você vira valiosa porque removível.',
      'Recebe crítica? Escuta sem defender. Depois processa se crítica vale.',
      'Gaste tempo com gente em outros departamentos. Entenda como empresa funciona.',
    ],
    avançado: [
      'Visibilidade na empresa é construída por consistência histórica. Não uma coisa espetacular.',
      'Relacionamento com chefe forte, mas não seja única referência. Exista independentemente.',
      'Saiba quando ficar silencioso. Maior poder é observar.',
      'Mude sua relação com deadline. É ferramenta, não luta.',
      'Construa reputação de pessoa que completa. Pequeno primeiro, depois big.',
    ]
  },
  
  'Insegurança e autoconfiança': {
    básico: [
      'Sua insegurança não é invisível. Trabalhe para acreditar que é capaz. Confiança cresce com vitórias.',
      'Não compare seu capítulo 1 com capítulo 20 de outro. A diferença é tempo, não talento.',
      'Mantenha registro de vitórias, mesmo pequenas. Quando insegurança bate, releia. Fatos ficam.',
      'Pessoas inseguras em você estão inseguras consigo. Problema não é você ser pequena.',
      'Não use "desculpa" para permissão. "Tenho uma pergunta" não "Desculpe, posso...".',
      'Quando pânico sobe, respire. Respiração controla nervosismo. Cinco respirações profundas.',
      'Não precisa ser melhor dentre todos. Boa o suficiente é alcançável.',
      'Dê a si mesma feedback compassivo que daria a amiga. Não "você é burra", diga "Errei, aprendo".',
      'Pânico é seu corpo preparando você. Não é fraqueza, é química.',
      'Não precisa estar 100% confiante para agir. 60% é suficiente.',
      'Pessoa critica seu trabalho? Escuta sem defender. Depois processa validade.',
      'Body language afeta confiança. Postura reta, olho no olho, mão firme.',
      'Você não precisa ser perfeita para ter autoridade. Você é expert na sua experiência.',
      'Você não é seus pensamentos. "Vou falhar" é pensamento, não fato.',
      'Fracasso é sinal que tentava coisa difícil. Sucesso fácil não desenvolve.',
      'Você é impostor se continua fingindo. Admitir limitação e aprender tira síndrome.',
    ],
    intermediário: [
      'Confiança real admite limitação. "Vou pesquisar" é mais confiante que fingir.',
      'Síndrome do impostor é comum entre competentes. Questionamento é sinal de exigência.',
      'Diferencie insegurança sobre capacidade de insegurança sobre aceitação.',
      'Sente impostora? Liste fatos sobre competência. Síndrome aproveita feelings.',
      'Entenda o que alimenta insegurança. Comparação? Medo? Perfeccionismo? Trabalhe especificamente.',
      'Failure resume. Registro do que tentou e falhou. Reduz medo.',
      'Merece seu lugar. Você foi selecionada porque fez esse caminho. Merecia.',
      'Não é suficiente? Revisa o que já fez. Projeto? Problema resolvido? Pessoa ajudada?',
    ],
    avançado: [
      'Confiança não é permanente, é prática. Mais você pratica coisas inseguras, menos insegura fica.',
      'Arrogância é insegurança invertida. Pessoa confiante não precisa fazer barulho.',
      'Fake it till you make it tem verdade. Aja confiante, corpo gera confiança real.',
    ]
  },
  
  'Amizades e relações no trabalho': {
    básico: [
      'Não confunda colega com amiga. Profissional com possível hierarquia. Distância a protege.',
      'Nunca fale em confidência sobre colega pra terceira. Fofoca viaja rápido.',
      'Aprenda separar trabalho de pessoal. Discordância profissional é normal.',
      'Pessoa se abre com você? Escute sem julgar. Às vezes pessoa só quer ser ouvida.',
      'Festas são extensão de trabalho. Beba com cuidado, observe mais que fale.',
      'Colega que partilha snack merece respeito. Generosidade constrói relacionamento.',
      'Colega tem dia ruim? Pergunte se tá bem. Oferecimento marca.',
      'Não compartilhe segredo da empresa com amigo fora.',
      'Colega erra? Não aproveita, ajuda. Dia pode chegar que você erra.',
      'Se dislike colega, ainda seja profissional. Separar separação sentimento.',
      'Fofoca sobre você? Regra: não passa adiante. Você é quebra-corrente.',
      'Seja pessoa em quem alguém confia. Aliados em crise. Confiança = moeda valiosa.',
      'Humor funciona mas não às custas de outro. Bullying é quando pessoa não ri junto.',
    ],
    intermediário: [
      'Com amiga no trabalho, expectativa clara de profissionalismo em público.',
      'Relacionamento forte com colegas não significa amizade fora. Normal desaparecer.',
      'Amigo fora da sua área. Perspectiva diferente, sem rivalidade.',
      'Colega em dificuldade? Se consegue ajudar, ajuda. Karma real.',
      'Lunch juntas é ótima oportunidade de conexão. Informal abre mais.',
      'Colega consegue algo? Inveja é normal. Depois, avalie como chegou. Inveja vira aprendizado.',
      'Falso custa mais que verdadeiro. Investimento em pessoa respeitada vira aliado.',
      'Quando tudo vai bem, construa relacionamento. Crise vem, pessoa é sua aliada.',
      'Desconforto com colega? Conversa privada. Não em reunião.',
      'Cuidado com quem nega culpa. Você quer colega que admite e corrige.',
      'Não precisa amiga de todos. Profissionalismo com distância é válido.',
      'Pessoa se abre? Guardar confiança cria lealdade.',
      'Comemoração vitória colega como sua. Gera respeito e maturidade.',
    ],
    avançado: [
      'Aliança pode te isolar de grupo. Mantenha postura independente.',
      'Desacordo profissional mas acordo pessoal abre resolução.',
      'Pior em relacionamento é desinteresse. Até adversário você tem respeito.',
    ]
  },
  
  'Carreira e decisões': {
    básico: [
      'Oportunidade que quer? Para e pensa. É realmente onde pretende ir? Impulso é diferente de estratégia.',
      'Primeiro trabalho não define você. É começo. Você aprenderá e muda.',
      'Feliz no trabalho? Aproveita pra aprender. Infeliz? Aproveita pra planejar próximo.',
      'Salary history não define próximo salary. Você renegocia cada mudança.',
      'Pensando em sair? Avise mentor. Input maior ajuda clarear visão.',
      'Não precisa resposta perfeita a "Aonde quer chegar". Direção aproximada basta.',
      'Procure diversidade cedo. Descobre o que gosta, não gosta.',
      'Não precisa permissão pra mudar trajetória. Carreira não é linear.',
      'Aprende coisa nova ainda? Se não, hora de sair. Aprendizado é combustível.',
      'Vai tomar decisão ruim. Aprende, reconhece em dois anos e muda.',
    ],
    intermediário: [
      'Trabalhe com gente melhor. Desconfortável mas cresce rápido.',
      'Salary é negociação. Se não pede aumento por medo, não recebe.',
      'Diferença entre ambiente que desafia e tóxico. Desafio faz crescer, tóxico destói.',
      'Crie plano B. Tranquilidade de backup deixa agir com menos medo.',
      'Carreira não é escalada reta. Lateral moves ensinam mais.',
      'Entre dois caminhos, escolha desconfortável. Crescimento está aí.',
      'Network é net worth. Pessoas que conhece = oportunidades.',
      'Saiba o que quer antes de perseguir coisa errada.',
      'Mudança de carreira é possível. Não tá presa.',
      'Cada job é aprendizado, mesmo o que não gostou.',
      'Senior role não é pra todos. Algumas gente valiosa em contributor.',
      'Seu valor quando resolve problemas únicos. Aprenda fazer isso.',
      'Consistency ano após ano vence tudo.',
      'Oferece algo melhor? Pode renegociar posição atual. Leverage.',
      'Background diferente é vantagem. Traz perspectiva ninguém tem.',
      'Recusa oportunidade porque "não tou pronta"? Nunca 100% pronta.',
      'Chefe não oferece se não mostrar interesse. Vem de você.',
      'Salary renegociação não é pessoal. É business.',
      'Pensa em mudar carreira? Testa antes. Paralelo project, freelancer.',
      'Networking dentro vs fora. Fora te protege monopensamento.',
    ],
    avançado: [
      'Único emprego não define valor. Paralelo project = portfolio. Demissão = pivô.',
      'Muda carreira? Testa antes de sair. Projeto paralelo, freelancer, voluntariado.',
      'Leverage. Crescendo, use o que aprendeu pra abrir portas maiores.',
    ]
  },
  
  'Disciplina e rotina': {
    básico: [
      'Ritual matinal = tom do dia. Café, banho, meditação um minuto.',
      'Diga não a coisas que não alignam com prioridade. Não protege seu tempo.',
      'Organize semana domingo. 15 minutos economiza horas de caos.',
      'Seu ambiente afeta disciplina. Caos você = caos você.',
      'Smartphone é ferramenta ou distração? Você escolhe. Coloca longe quando foca.',
      'Organize semana por temas de dia. Padrão ajuda cérebro ativar.',
      'Agenda é respeito. "Vou estudar segunda 19h" significa compromisso.',
      'Sistema de recompensa. Estuda hora, ganha 15 min scroll.',
      'Hábito robusto sobrevive caos. Rotina que importa é aquela em crise.',
      'Falha sistêmica? Não desisti. Diga "isso não funcionou, testo outra".',
    ],
    intermediário: [
      'Rastreie rotina por semana, não dia. Semana é realista.',
      'Perde rotina dia? Não culpa. Volta amanhã. Culpa paralisa.',
      'Picos de energia? Aloque pesado aí. Corpo contra corpo não funciona.',
      'Perde rotina 3+ dias? Senta e repensa. Ruim é pior que nenhuma.',
      'Rastreie próprias métricas. Horas? Vezes? Tempo? Dados = accountability.',
    ],
    avançado: [
      'Disciplina de verdade é automático. Rotina consolida tira questão.',
      'Construa anti-frágil. Componente falha, continua funcionando.',
      'Rotina estruturada deixa espaço flexível. Você tem horário mas ordem você escolhe.',
      'Rotina sem propósito é prisão. Saiba porquê, vira natural.',
    ]
  },
  
  'Aprendizado e evolução': {
    básico: [
      'Aprende mais com alguém avançado que livro sozinha.',
      'Aprende em formato cérebro aprende melhor. Vídeo, texto, audio.',
      'Aprende novo? Ensina alguém. Teach-to-learn é poderoso.',
      'Erro é melhor professor. Journal sobre erros.',
      'Aprendizado nem sempre parece até semanas depois.',
      'Esquece 90% se não revisar semana. Revisão é crítica.',
      'Profundidade diferencia. Superficial não vale.',
      'Curiosidade é muscle. Mais questiona, mais profundo pensa.',
      'Aprendizado é contínuo. Saia de conforto.',
      'Maior recurso é sua rede. Pergunte.',
      'Novo? Ensina dia seguinte. Força cérebro consolidar.',
      'Livros não precisa linear. Sem interesse, pula.',
      'Estuda? Fecha material. Tenta lembrar. Não lembra = ensina falta.',
      'Ensine novo em linguagem diferente. Recodificação acelera.',
    ],
    intermediário: [
      'Lista de pessoas quer aprender. Procura atributos. Estude pessoas.',
      'Project de aprendizado. "Estudo com projeto" vs "Estudo". Primeira tem urgência.',
      'Aprenda por canais diferentes. Vídeo? Não. Leitura? Não. Conversa? Sim.',
      'Aprendizado contínuo. Saia conforto.',
    ],
    avançado: [
      'Aprendizado verdadeiro quando explica simples complexo. Confuso = não consolidou.',
      'Escreva aprende. Blog, journal, slack. Escrita força síntese.',
    ]
  },
  
  'Erros comuns de iniciantes': {
    básico: [
      'Não pede feedback? Realmente precisa.',
      'Espera "pronta" antes começar? Nunca 100%.',
      'Feedback como ataque? Trabalho não é você.',
      'Não documenta processo? Fica indispensável ruim.',
      'Quer provar algo não precisa em primeiro job.',
      'Não renegocia salary? Dinheiro importante.',
      'Deixa toxicidade? Tenta mudar primeiro.',
      'Não cria relacionamento enquanto bem? Protege em crise.',
      'Um erro define vida toda? Não define.',
      'Não toma iniciativa porque "chefe não pediu"? Diferencia você.',
      'Não faz networking "é usar"? Genuíno é conectar gente respeita.',
      'Quer parecer ocupada pra parecer importante? Ocupado = não conseguiu priorizar.',
      'Não faz review de ano. "Como foi? Aprendi? Melhor?" Muda se reflete.',
    ],
    intermediário: [
      'Fracasso job1 = não é capaz? Experiência é dados. Job2 aplica.',
      'Não desabilita gente que errou. Erram, crescem. Judge bloqueia.',
      'Primeira oportunidade = ideal? Não. Outras virão.',
      'First salary = future. Negocia bem, crescimento % alto.',
      'Plano ambicioso demais todo ano. Pequeno, consolida, expande.',
    ],
    avançado: [
      'Decisão ótima ano pode desastre 5. Pensa impacts longo prazo.',
    ]
  },
  
  'Networking': {
    básico: [
      'LinkedIn é ferramenta. Foto profissional, bio clara, experiência verificada.',
      'Alguém ajuda? Agradeça genuinamente. Reconhecimento = valued.',
      'Melhor networking é ser muito bom no que faz. Abre portas.',
      'Pessoas gostam ajudar genuíno. Falso se vê.',
      'Networking é relacional. Cultiva de verdade.',
      'Primeiro contato é crítico. Primeira impressão abre ou fecha.',
      'Conhece alguém interessante? Siga-up. Não deixa esquecer.',
      'Network é maior que pensa. Mapeie e cultive.',
      'Ajude primeiro, depois peça. Generosidade é currency.',
      'Qualidade relação > quantidade contatos.',
      'Pessoas mudam empresa, contexto. Manter contato é inteligente.',
      'Hobby ou interesse fora trabalho? Conversa ponte natural.',
      'Conhece em evento? 3 dias pra conectar LinkedIn. Depois estranho. Dia 3 perfeito.',
    ],
    intermediário: [
      'Mentor não precisa CEO. Dois passos à frente te guia.',
      'Networking é investimento. Tempo quando bem colhe tempo ruim.',
      'Ajuda quando embaixo agora = chefe depois. Kindness é investment.',
      'Qualidade conversas > quantidade cartões. Verdade 3 > vazia 30.',
      'Pessoa em rede que energiza você. Drain = evita.',
    ],
    avançado: [
      'Network é muscle. Exercício regular. Negligence = atrophy.',
    ]
  },
  
  'Mentalidade profissional': {
    básico: [
      'Não controla resultado, controla esforço. Foca aí.',
      'Vítima-ismo nunca vai frente. Agência mental = move.',
      'Maior limite é mental, não material.',
      'Fracasso = tentava coisa difícil bastante.',
      'Gratidão é gratidão. Agradeça genuinamente.',
      'Mental afeta performance. Cultiva saúde mental.',
      'Responsável por sua carreira. Ninguém cuida por você.',
      'Ambiente escolhe afeta pessoa vira. Escolhe bem.',
      'Valores importam. Não quer sucesso violando padrão.',
      'Consistency longo prazo = ganha. Não um brilho.',
      'Paciência com processo. Valiosa leva tempo. Consistency ano = segredo.',
      'Ruim demais? Para. Não fraqueza, auto-cuidado.',
      'Evite vítima-ismo. "Não me dão oportunidade" = sua responsabilidade criar.',
    ],
    intermediário: [
      'Não vai ser favorita todos. Tudo bem. Verdadeira alguns > falsa muitos.',
      'Inveja é ferramenta. O que quer dela? Como consigo? Vira ambição.',
      'Control esforço, não resultado. Faz melhor job, deixa ir.',
      'Capítulo 5 você vs capítulo 25 dela? Óbvio pior. Mantem seu olhar seu progresso.',
      'Resist perfeição. Perfeição = inimigo bom. Pronto > perfeito.',
      'Frustrated? Pause. Talvez muita expectativa. Precise realistic.',
    ],
    avançado: [
      'Mindset determina ceiling. Acredita consegue = climbable. Não consegue = walls.',
    ]
  }
};

// ==================== GERAÇÃO AUTOMÁTICA 1000+ ====================

let todasOsConselhos = [];
let id = 1;

for (const categoria of todasAsCategorias) {
  const conselhos = conselhosPorCategoria[categoria];
  
  for (const nivel of ['básico', 'intermediário', 'avançado']) {
    const textos = conselhos[nivel] || [];
    
    // 33 aprox por nível (33*3 = 99 ≈ 100 por categoria)
    for (let i = 0; i < 33; i++) {
      const texto = textos[i % textos.length] || 'Conselho padrão sobre profissionalismo.';
      
      todasOsConselhos.push({
        id: id++,
        categoria: categoria,
        nivel: nivel,
        texto: texto
      });
    }
  }
}

// ==================== FUNÇÕES EXPORTADAS ====================

export function getConselhoAleatorio(categoria = null) {
  let disponibles = todasOsConselhos;
  
  if (categoria) {
    disponibles = disponibles.filter(c => c.categoria.toLowerCase() === categoria.toLowerCase());
  }
  
  if (disponibles.length === 0) return null;
  return disponibles[Math.floor(Math.random() * disponibles.length)];
}

// Função para gerar conselho determinístico baseado em data (mesmo conselho para o mesmo dia)
export function getConselhoDoDia(data = new Date(), categoria = null) {
  let disponibles = todasOsConselhos;
  
  if (categoria) {
    disponibles = disponibles.filter(c => c.categoria.toLowerCase() === categoria.toLowerCase());
  }
  
  if (disponibles.length === 0) return null;
  
  // Usar a data como seed para gerar índice consisten
  const dateString = data.toISOString().split('T')[0]; // YYYY-MM-DD
  let hash = 0;
  for (let i = 0; i < dateString.length; i++) {
    const char = dateString.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  const index = Math.abs(hash) % disponibles.length;
  return disponibles[index];
}

export function getConselhosAleatoriosDiferentes(quantidade, categoria = null) {
  let disponibles = todasOsConselhos;
  
  if (categoria) {
    disponibles = disponibles.filter(c => c.categoria.toLowerCase() === categoria.toLowerCase());
  }
  
  const resultado = [];
  const indices = new Set();
  
  while (resultado.length < Math.min(quantidade, disponibles.length)) {
    const idx = Math.floor(Math.random() * disponibles.length);
    if (!indices.has(idx)) {
      indices.add(idx);
      resultado.push(disponibles[idx]);
    }
  }
  
  return resultado;
}

export function getCategorias() {
  return [...new Set(todasOsConselhos.map(c => c.categoria))];
}

export function getConselhosPorNivel(nivel) {
  return todasOsConselhos.filter(c => c.nivel === nivel);
}

export function getConselhosComFiltros(categoria = null, nivel = null) {
  let resultado = todasOsConselhos;

  if (categoria) {
    resultado = resultado.filter(c => c.categoria.toLowerCase() === categoria.toLowerCase());
  }

  if (nivel) {
    resultado = resultado.filter(c => c.nivel === nivel);
  }

  return resultado;
}

export function getTotalConselhos() {
  return todasOsConselhos.length;
}

export function adicionarAoHistorico(conselho) {
  const historico = JSON.parse(localStorage.getItem('conselhos_historico') || '[]');
  
  if (historico.length > 0 && historico[historico.length - 1].id === conselho.id) {
    return historico;
  }

  historico.push({
    ...conselho,
    visualizadoEm: new Date().toISOString()
  });

  if (historico.length > 50) {
    historico.shift();
  }

  localStorage.setItem('conselhos_historico', JSON.stringify(historico));
  return historico;
}

export function getHistoricoConselhos() {
  return JSON.parse(localStorage.getItem('conselhos_historico') || '[]');
}

export function limparHistoricoConselhos() {
  localStorage.removeItem('conselhos_historico');
}

export default todasOsConselhos;
