# Landing Page — Nutricionista

Página estática (HTML/CSS/JS puro, sem build) para acompanhamento nutricional: emagrecimento, performance na corrida e nutrição comportamental.

## Estrutura

- `index.html` — conteúdo e estrutura da página (11 seções do framework de landing page)
- `style.css` — estilos
- `script.js` — configuração do link de WhatsApp e ano do rodapé
- `COPY.md` — texto completo da landing page em markdown, com notas sobre placeholders

## Antes de publicar, edite:

1. **`script.js`** — troque `WHATSAPP_NUMBER` pelo número real (formato `55DDDNUMERO`, só dígitos) e ajuste `WHATSAPP_MESSAGE`.
2. **`index.html`** — substitua os textos entre colchetes `[...]`: nome da nutricionista, valores dos planos, depoimentos reais de WhatsApp, número de pacientes atendidos.
3. Troque `[Nome da Nutricionista]` no `<title>`, no header e no rodapé.

## Como editar depois de publicado

Basta editar os arquivos neste repositório e dar `git push` — a Vercel publica automaticamente a nova versão em produção.

## Publicar na Vercel (uma vez)

1. Acesse https://vercel.com e faça login com sua conta GitHub.
2. Clique em **Add New → Project**.
3. Selecione o repositório `nutri-eduardo-cavadas`.
4. Framework preset: **Other** (é HTML estático, não precisa de build command).
5. Clique em **Deploy**.

A partir daí, todo `git push` nesse repositório publica automaticamente uma nova versão.

## Rodar localmente

Abra `index.html` direto no navegador, ou rode um servidor simples:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.
