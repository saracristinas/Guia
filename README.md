# 📈 Guia de Desenvolvimento Pessoal

Um aplicativo web interativo para acompanhar sua evolução profissional através de anotações, reflexões, conselho diário e backup automático dos dados.

## ✨ Funcionalidades

- **📝 Anotações** - Registre seus pensamentos e aprendizados
- **🔍 Reflexões** - Respostas a perguntas guiadas de auto-reflexão
- **💡 Conselho do Dia** - Um conselho profissional determinístico a cada dia
- **❤️ Conselhos Salvos** - Guarde conselhos importantes para consultar depois
- **📊 Estatísticas** - Acompanhe seu progresso
- **💾 Backup Completo** - Exporte em JSON, CSV, Excel (5 abas) e PDF profissional

## 🚀 Deploy Rápido

### 1️⃣ GitHub

O projeto já está pronto. Apenas faça commit e push:

```bash
git add .
git commit -m "Initial commit"
git push -u origin main
```

### 2️⃣ Vercel (Um clique)

**Opção A - Automático:**
- Acesse [vercel.com/new](https://vercel.com/new)
- Conecte seu repositório GitHub
- Clique "Deploy"

**Opção B - Link direto:**
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fvocê%2Fguide-project)

Seu app estará online em segundos! 🎉

## 💻 Desenvolvimento Local

### Pré-requisitos

- Node.js 16+
- npm ou yarn

### Instalação

```bash
npm install
```

### Começar

```bash
npm run dev
```

Acesse http://localhost:5173

### Build para Produção

```bash
npm run build
npm run preview
```

## 📁 Estrutura

```
src/
├── components/
│   ├── shared/         # Componentes reutilizáveis
│   │   └── diario/     # Componentes da aba Diário
│   └── layout/         # Layout principal
├── pages/              # Páginas da aplicação
├── lib/                # Lógica e dados
│   ├── conselhosData.js
│   ├── exportUtils.js  # Exportação de dados
│   └── utils.js
└── App.jsx             # Rotas principais
```

## 🛠️ Tecnologias

- **React 18** - UI
- **Vite** - Build tool
- **Tailwind CSS** - Estilos
- **Lucide Icons** - Ícones
- **html2pdf.js** - Exportação PDF
- **XLSX** - Exportação Excel
- **localStorage** - Persistência de dados

## 📦 Formatos de Exportação

| Formato | Conteúdo | Uso |
|---------|----------|-----|
| **JSON** | Estrutura completa | Backup/Importação |
| **CSV** | 4 arquivos separados | Excel pt-BR |
| **Excel** | 5 abas diferentes | Análise de dados |
| **PDF** | Relatório profissional | Impressão/Compartilhamento |
| **TXT** | Texto formatado | Leitura simples |

## 🔧 Scripts

```bash
npm run dev        # Desenvolvimento
npm run build      # Build produção
npm run preview    # Preview build
npm run lint       # Verificar codigo
```

## 📝 Licença

MIT

## 👨‍💻 Autor

Sara Sales

---

**Status:** ✅ Pronto para produção
- `src/index.css` - Estilos globais

## Módulos

1. Dashboard - Visão geral do progresso
2. Mapa de Perfil - Autoconhecimento
3. Direcionamento de Carreira - Planejamento
4. Comunicação Profissional - Habilidades
5. Postura no Trabalho - Imagem profissional
6. Medo e Autossabotagem - Superação
7. Plano de Entrada - Estratégia
8. Sua Experiência como Vantagem - Portfólio
9. Crescimento na Empresa - Desenvolvimento
10. Projetos e Prática - Casos
11. Networking - Conexões
12. Simulador de Entrevista - Preparação
13. Plano de Ação Final - Metas
