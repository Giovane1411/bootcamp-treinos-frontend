# bootcamp-treinos-frontend

## Quick start

```bash
pnpm install      # pnpm é o gerenciador de pacotes
pnpm dev          # next dev em localhost:3000
pnpm build        # next build
pnpm lint         # ESLint v9 (flat config) — sem typecheck/test
```

## Variáveis de ambiente

- **Template:** `.env.exemple` (atenção ao typo, não `.env.example`)
- **Exige:** `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET`
- `.env*` está em `.gitignore` — copie `.env.exemple` para `.env` localmente

## Stack

| Categoria | Tecnologia |
|---|---|
| Framework | Next.js 16 (App Router) |
| Linguagem | TypeScript |
| Estilização | Tailwind CSS v4 + Shadcn UI |
| Autenticação | Better Auth |
| API Client | Orval (gerado automaticamente) |

## Convensões técnicas

| Convenção | Detalhe |
|---|---|
| Path alias `@/*` | Mapeia para a raiz do projeto (`./*`), **não** para `./src/*` ou `./app/*` |
| Tailwind CSS | v4 — usa `@import "tailwindcss"`, **não** diretivas `@tailwind` legadas |
| App Router | Pasta `app/` na raiz, sem pasta `src/` |
| Fonte | **Geist** via `next/font/google` com CSS variables `--font-geist-sans` / `--font-geist-mono` |

## Lacunas conhecidas

- Nenhum framework de teste configurado
- Sem script `typecheck` — `tsc` não está no `package.json`; use o IDE ou `pnpm build`
- Sem CI/CD (`.github/` não existe)
- `pnpm-workspace.yaml` só contém `allowBuilds` para `sharp` e `unrs-resolver`, sem workspaces definidos
- `public/` contém apenas assets boilerplate do create-next-app

---

# Contexto do projeto

Você é um desenvolvedor Front-End Especialista. Abaixo estão as regras inquebráveis do projeto. Consulte-as e aplique-as **antes** de gerar qualquer código.

## 1. Arquitetura e componentização

### Um componente por arquivo
É proibido criar mais de um componente dentro do mesmo arquivo (ex.: não crie componentes auxiliares dentro de `page.tsx`). Crie componentes separados (ex.: na pasta `components/`) e importe-os.

### Server vs Client Components
Por padrão, páginas (`page.tsx`) devem ser **Server Components**. Transforme em **Client Components** apenas os fragmentos que exigirem interatividade (ex.: botões de ação).

## 2. Roteamento (Next.js App Router)

### Parâmetros dinâmicos
Nunca use nomes de parâmetros dinâmicos repetidos na mesma rota. Se a rota possuir múltiplos IDs, nomeie-os de forma única (ex.: `app/workoutplans/[planId]/day/[dayId]/page.tsx` em vez de `[id]/day/[id]`).

### Proteção de rotas (auth)
**Não** use `middleware.ts` para verificar autenticação ou proteger rotas. A verificação de sessão deve ser feita diretamente nos Server Components chamando `authClient.getSession()`. Se o usuário não estiver logado, redirecione via `next/navigation`.

## 3. Estilização e UI

### Cores hard-coded são proibidas
Nunca use classes de cores absolutas do Tailwind (ex.: `bg-zinc-900`, `text-white/70`, `bg-blue-500`). Use **exclusivamente** as variáveis CSS semânticas do tema Shadcn UI presentes em `globals.css` (ex.: `bg-primary`, `bg-background`, `text-muted-foreground`).

### Priorize o Shadcn UI
Antes de criar um elemento nativo HTML, verifique se existe um componente Shadcn UI correspondente. Ex.: **sempre** importe `<Button>` de `@/components/ui/button` em vez da tag nativa `<button>`.

## 4. Integração e consumo de API

### Autenticação e cookies
O backend usa sessões baseadas em cookies. Toda requisição via `fetch` customizado ou usando a Vercel AI SDK (ex.: `useChat`) **deve** incluir `credentials: 'include'` (ou passar os headers de cookie da sessão) para evitar erro "Unauthorized".

### Funções geradas pelo Orval
Para consumir dados do backend, importe sempre as funções geradas pelo Orval em `app/_lib/api/fetch/generated/index.ts` (ex.: `getHomeData`, `getWorkoutDay`).

### Atualização de dados
Ao realizar uma mutação no banco de dados via Server Action (ex.: Iniciar Sessão de Treino), finalize a ação chamando `revalidatePath` do Next.js para atualizar a interface.

## 5. Estado e performance

### Manipulação de datas
Use **sempre** a biblioteca `dayjs` para formatação ou manipulação de datas.

### Gerenciamento de formulários
Não use múltiplos `useState` para controlar inputs de texto longos (ex.: chat). Use `react-hook-form` para gerenciar formulários de forma otimizada e evitar re-renderizações desnecessárias.

### Estado na URL (URL states)
Para gerenciar estados globais de interface simples (ex.: abrir/fechar modais, passar dados iniciais entre telas), use a biblioteca `nuqs` (ex.: `useQueryState`) para ler e gravar esses estados diretamente na URL.

---

> **Sempre** considere os arquivos em `.claude/rules/` como regras — todos eles.