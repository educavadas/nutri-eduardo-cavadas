# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Três públicos principais, todos chegando via tráfego orgânico ou Google Ads:
- Pessoas que querem emagrecer de forma definitiva (não apenas em uma dieta pontual).
- Corredores/atletas de endurance buscando melhora de performance através da nutrição.
- Pessoas que querem melhorar sua relação com a comida (nutrição comportamental), saindo do ciclo de dietas restritivas.

Rotina puxada e pouco tempo são constantes entre esses públicos; a maior objeção é confiar que vale o investimento (tempo, dinheiro, mudar de abordagem).

## Product Purpose

Converter tráfego morno/frio em agendamento de consulta via WhatsApp, para um serviço de acompanhamento nutricional contínuo (não uma consulta isolada).

## Positioning

O produto central é o **plano de acompanhamento contínuo** (trimestral, semestral ou anual), presencial ou online. A consulta avulsa existe mas é precificada mais alta deliberadamente, para funcionar como âncora que empurra o cliente para um dos planos — ela não é a oferta em destaque na página.

### Tabela de preços (confirmada em 2026-07-29)

| Oferta | Total | Por mês |
|---|---|---|
| Consulta avulsa | R$ 500 | — (consulta única, sem acompanhamento) |
| Online 3 meses | R$ 900 | R$ 300 |
| Online 6 meses | R$ 1.500 | R$ 250 |
| Online 12 meses | R$ 2.400 | R$ 200 |
| Presencial 3 meses | R$ 1.200 | R$ 400 |
| Presencial 6 meses | R$ 2.100 | R$ 350 |
| Presencial 12 meses | R$ 3.600 | R$ 300 |

Presencial é deliberadamente mais caro que online em todas as durações (inclui avaliação física). **O nível marcado como "o mais escolhido" é o Rota, de 6 meses.**

Nomes dos níveis na página: Avaliação (avulsa) → Base (3 meses) → Rota (6 meses) → Cume (12 meses).

> **Conflito não resolvido:** o material ASCENSO anterior (`~/Projects/ascenso-landing/index.html`) traz online 3 meses a 3× R$ 270 (R$ 810) e presencial 6 meses a 6× R$ 360 (R$ 2.160), além de não ter plano de 12 meses e listar um terceiro consultório em Copacabana. Os valores acima são os informados em 2026-07-29 e prevalecem; se o material antigo estiver correto em algum ponto, corrigir aqui primeiro.

A âncora que a página deve explorar: o anual online (R$ 200/mês) custa menos da metade de uma consulta avulsa (R$ 500) e inclui acompanhamento contínuo. Valores são exibidos por mês ("3× R$ 300") porque a parcela é o número que atrai, com o total ao lado para transparência.

Mecanismo diferenciador: resultado sustentado vem de acompanhamento e ajuste contínuo do plano ao longo do tempo, não de uma orientação pontual — isso é o que separa este serviço de uma consulta avulsa comum.

## Operating Context

- Fonte de tráfego: orgânico + Google Ads.
- Ação única desejada: agendar consulta pelo WhatsApp — número **21 96800-9190** (CTA único em toda a página).
- **Presencial: dois consultórios no Rio de Janeiro — Botafogo e Tijuca.**
- **Online: sem restrição geográfica, atende de qualquer lugar do mundo.**
- A localização é fato comercial relevante: quem busca "nutricionista Botafogo" ou "nutricionista Tijuca" no Google é tráfego de alta intenção, e quem está fora do Rio precisa saber de imediato que o online resolve.
- Página em Next.js + Astryx (design system), hospedada na Vercel com deploy automático a cada push no GitHub.

## Capabilities and Constraints

- Landing page pública, sem coleta ou exibição de dados de pacientes — sem exigência de compliance/LGPD específica documentada para esta página.
- Prova social disponível: apenas depoimentos via captura de conversas de WhatsApp (ainda não fornecidos; hoje são placeholders no código).
- Sem menções de mídia, prêmios ou estatísticas confirmadas ainda (placeholders `[X]` pacientes, valores dos planos).

## Brand Commitments

- Marca: **ASCENSO** (as duas últimas letras, "SO", recebem o âmbar da marca — assinatura visual definida pelo próprio material anterior). Profissional responsável: **Eduardo Cavadas**.
- Mote: **"No seu ritmo, até o topo."**
- Tese central: **"Dieta boa é a que você mantém."**
- Tom de voz: profissional, porém amigável; posicionamento premium.
- Metáfora estruturante: a **subida/escalada**. Os níveis de plano são degraus nomeados — Avaliação (avulsa), **Base**, **Rota**, **Cume** — e essa nomenclatura é compromisso de marca, não decoração.
- Três pilares do método: **Plano individualizado**, **Cabeça no jogo** (trabalho comportamental), **Ajuste contínuo** (revisão a cada 30 dias).

## Evidence on Hand

- Depoimentos reais: nenhum inserido ainda — três placeholders na página (`[Inserir print/trecho de depoimento via WhatsApp #...]`) aguardando prints reais autorizados pelos pacientes.
- Sem menções de mídia/prêmios registradas.
- Sem valores de planos ou número de pacientes atendidos confirmados ainda (placeholders `[X]`, "[Inserir valores dos planos]").

## Product Principles

1. Acompanhamento contínuo é o produto — a página nunca deve fazer a consulta avulsa parecer a opção principal.
2. Uma página só, um público-alvo por vez na leitura, mas atendendo aos três arquétipos (emagrecimento, performance, comportamental) sem fragmentar em páginas separadas.
3. CTA único e repetido: agendar pelo WhatsApp. Nenhuma ação concorrente.
4. Remoção de atrito explícita perto de cada CTA (sem compromisso, resposta rápida).

## Accessibility & Inclusion

Nenhum requisito específico de acessibilidade confirmado além das boas práticas padrão.
