# Landing Page — Nutricionista

Next.js (App Router) + [Astryx](https://github.com/facebook/astryx) (design system da Meta, tema `neutral` em modo escuro) para acompanhamento nutricional: emagrecimento, performance na corrida e nutrição comportamental.

## Estrutura

- `app/page.tsx` — conteúdo e estrutura da página (11 seções do framework de landing page), usando componentes Astryx (`Section`, `Heading`, `Text`, `Card`, `Grid`, `Table`, `Link`, etc.)
- `app/layout.tsx` — metadata (title/description) e root layout
- `app/theme.ts` — **fonte de verdade do tema** (`defineTheme`, paleta ASCENSO)
- `app/theme-built/` — tema compilado, gerado. Não edite à mão
- `app/providers.tsx` — aplica o tema compilado e o `LinkProvider`
- `app/globals.css` — imports do Astryx (reset/tema) + utilitários próprios (grid do hero, botões CTA, cards de estatística)
- `lib/whatsapp.ts` — número e mensagem padrão do WhatsApp
- `COPY.md` — texto completo da landing page em markdown, com notas sobre placeholders

## Antes de publicar, edite:

1. **`lib/whatsapp.ts`** — troque `WHATSAPP_NUMBER` pelo número real (formato `55DDDNUMERO`, só dígitos) e ajuste `WHATSAPP_MESSAGE`.
2. **`app/page.tsx`** — substitua os textos entre colchetes `[...]`: nome da nutricionista, valores dos planos, depoimentos reais de WhatsApp, número de pacientes atendidos, foto (troque o placeholder `.hero-image-placeholder` por uma imagem real via `next/image`).
3. Troque `[Nome da Nutricionista]` no header, footer e em `app/layout.tsx` (metadata).

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Ao mexer nas cores ou fontes

O tema é pré-compilado para não injetar estilos via JavaScript a cada carregamento. Depois de editar `app/theme.ts`, rode:

```bash
npm run theme:build
```

Sem isso, a alteração não aparece na página.

## Build de produção

```bash
npm run build
npm start
```

## Como editar depois de publicado

Basta editar os arquivos neste repositório e dar `git push` — a Vercel publica automaticamente a nova versão em produção.

## Publicar na Vercel (uma vez)

1. Acesse https://vercel.com e faça login com sua conta GitHub.
2. Clique em **Add New → Project**.
3. Selecione o repositório `nutri-eduardo-cavadas`.
4. Framework preset: **Next.js** (a Vercel detecta automaticamente pelo `package.json`/`next.config.ts`).
5. Clique em **Deploy**.

> Se o projeto já foi criado antes com preset **Other** (versão estática anterior), entre em **Project Settings → General → Framework Preset** e troque para **Next.js**, ou apague e reimporte o projeto.

A partir daí, todo `git push` nesse repositório publica automaticamente uma nova versão.
