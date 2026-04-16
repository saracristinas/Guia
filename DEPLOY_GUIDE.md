# 🚀 Guia de Deploy - GitHub + Vercel

## Pré-requisitos

1. ✅ [GitHub Desktop](https://desktop.github.com/) ou git CLI instalado
2. ✅ Conta no [GitHub](https://github.com)
3. ✅ Conta no [Vercel](https://vercel.com)

---

## Passo 1️⃣: Criar Repositório no GitHub

### Variante A: Usando GitHub Desktop

1. Abra GitHub Desktop
2. File → New Repository
3. Name: `guide-project`
4. Local Path: `/Users/sarasales/Downloads/guide-project`
5. Clique "Create Repository"
6. Clique "Publish repository"
7. Escolha "Public" ou "Private"
8. Clique "Publish Repository"

### Variante B: Usando Terminal

```bash
cd /Users/sarasales/Downloads/guide_project

# Já iniciado? Se não:
git init

# Configurar remoto
git remote add origin https://github.com/SEU_USUARIO/guide-project.git

# Branch principal
git branch -M main

# Adicionar tudo
git add .

# Primeiro commit
git commit -m "Initial commit: Guia de Desenvolvimento Pessoal"

# Fazer push
git push -u origin main
```

---

## Passo 2️⃣: Fazer Push para GitHub

### Via Terminal

```bash
cd /Users/sarasales/Downloads/guide_project
git add .
git commit -m "Update: Sistema refatorado com Conselho do Dia"
git push
```

### Via GitHub Desktop

1. Escreva uma mensagem no campo "Summary"
2. Clique "Commit to main"
3. Clique "Push origin" no canto superior direito

---

## Passo 3️⃣: Deploy na Vercel

### Mais Fácil: Vercel Git Integration

1. Acesse [vercel.com](https://vercel.com)
2. Clique "New Project"
3. Clique "Import Git Repository"
4. Procure por `guide-project`
5. Clique "Import"
6. Framework: **Vite**
7. Root Directory: `.` (padrão)
8. Clique "Deploy"

**Pronto!** 🎉 Seu app estará em:
```
https://guide-project-XXXXX.vercel.app
```

---

## Passo 4️⃣: Configurar Domínio Personalizado (Opcional)

1. No Vercel, vá para "Settings" do projeto
2. Clique em "Domains"
3. Adicione seu domínio
4. Siga as instruções de DNS

---

## ✅ Checklist Final

- [ ] Deletou a pasta `dist` localmente
- [ ] Repositório criado no GitHub
- [ ] Código feito push para GitHub
- [ ] Projeto importado no Vercel
- [ ] App deployado e funcionando
- [ ] URL do Vercel testada

---

## 🔧 Comandos Úteis

### Verificar status

```bash
git status
```

### Ver histórico

```bash
git log --oneline
```

### Fazer alterações e push

```bash
git add .
git commit -m "Sua mensagem aqui"
git push
```

### Desfazer último commit (cuidado!)

```bash
git reset --soft HEAD~1
```

---

## 🆘 Troubleshooting

### Erro: "fatal: not a git repository"

```bash
cd /Users/sarasales/Downloads/guide_project
git init
git remote add origin https://github.com/SEU_USUARIO/guide-project.git
```

### Erro: "Permission denied"

Verifique suas credenciais de SSH:
```bash
ssh -T git@github.com
```

### Vercel não encontra o repositório

- Asegure-se de fazer push para `main` branch
- Verifique permissões no GitHub
- Reconecte seu GitHub no Vercel

### App não monta no Vercel

- Verifique `vercel.json` está correto
- Rode `npm run build` localmente para testar
- Verifique os logs no Vercel Dashboard

---

## 📚 Documentação

- [Git Docs](https://git-scm.com/doc)
- [GitHub Docs](https://docs.github.com)
- [Vercel Docs](https://vercel.com/docs)
- [Vite Docs](https://vitejs.dev)

---

**Dúvidas?** Veja os logs do Vercel para mais detalhes!
