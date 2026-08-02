import {Section} from '@astryxdesign/core/Section';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/VStack';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Icon} from '@astryxdesign/core/Icon';
import {whatsappHref} from '@/lib/whatsapp';
import {RungReveal} from './RungReveal';

const NUTRITIONIST = 'Eduardo Cavadas';
const METHOD = 'ASCENSO';
const INSTAGRAM = 'dudussoares';
/**
 * Second contact path, for when wa.me cannot open — a desktop visitor without
 * WhatsApp Web currently has nowhere else to go.
 * TODO: replace with the real address to turn this into a mailto link.
 */
const EMAIL: string | null = null;

/** The last two letters carry the accent — the method's own signature. */
function MethodMark() {
  return (
    <span className="method-mark">
      Método {METHOD.slice(0, -2)}
      <span className="method-mark-tail">{METHOD.slice(-2)}</span>
    </span>
  );
}

function Cta({
  variant,
  message,
  children,
  size,
  block,
}: {
  variant: 'primary' | 'secondary';
  message?: string;
  children: React.ReactNode;
  size?: 'sm';
  /** Full-width below 480px, where the real labels outgrow the viewport. */
  block?: boolean;
}) {
  return (
    <Link
      href={whatsappHref(message)}
      isExternalLink
      isStandalone
      className={[
        'cta',
        `cta--${variant}`,
        size === 'sm' ? 'cta--sm' : '',
        block ? 'cta--block' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </Link>
  );
}

function CheckRow({children}: {children: React.ReactNode}) {
  return (
    <li>
      <HStack gap={3} vAlign="start">
        <Icon icon="check" color="accent" size="sm" />
        <Text type="body">{children}</Text>
      </HStack>
    </li>
  );
}

const BENEFITS = [
  'Resultado real e sustentado, sem efeito sanfona',
  'Mais energia e desempenho nos treinos e corridas',
  'Uma relação com a comida sem culpa e sem restrição extrema',
  'Ajustes no plano conforme sua rotina, viagens e imprevistos',
  'Suporte contínuo entre uma consulta e outra',
];

const DIFFERENTIATORS = [
  'Acompanhamento ao longo do tempo, não uma consulta e boa sorte',
  'Planos pensados para quem tem rotina puxada',
  'Foco em performance esportiva além da estética, quando é o seu objetivo',
  'Nutrição comportamental para quem já cansou de dieta restritiva',
  'Presencial ou online, sem perder qualidade no acompanhamento',
  'Ajustes sempre que sua rotina, treino ou objetivo mudar',
];

const COMPARISON = [
  {feature: 'Acompanhamento contínuo', avulsa: false, plano: true},
  {feature: 'Ajustes ao longo do tempo', avulsa: false, plano: true},
  {feature: 'Suporte entre consultas', avulsa: false, plano: true},
];

const BRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
});

interface PlanPrice {
  months: number;
  total: number;
}

interface Rung {
  level: string;
  name: string;
  duration: string;
  summary: string;
  /** A single price with no modality split (the one-off consultation). */
  flat?: number;
  online?: PlanPrice;
  presencial?: PlanPrice;
  recommended?: boolean;
  includes: readonly string[];
}

/**
 * The ascent: four rungs, each one a stage of the climb. Totals are the
 * contract; the instalment is what the visitor reads.
 */
const RUNGS: readonly Rung[] = [
  {
    level: 'Avulsa',
    name: 'Avaliação',
    duration: 'Consulta única',
    summary: 'Uma consulta e um plano em PDF. Sem acompanhamento depois.',
    flat: 500,
    includes: [
      'Avaliação completa',
      'Plano alimentar em PDF',
      'Sem retornos nem ajustes',
    ],
  },
  {
    level: 'Nível 1',
    name: 'Base',
    duration: '3 meses',
    summary: 'O tempo mínimo para o plano sair do papel e virar rotina.',
    online: {months: 3, total: 900},
    presencial: {months: 3, total: 1200},
    includes: [
      'Consulta inicial + retornos',
      'Revisão do plano a cada 30 dias',
      'Suporte no WhatsApp entre consultas',
    ],
  },
  {
    level: 'Nível 2',
    name: 'Rota',
    duration: '6 meses',
    summary: 'Onde o hábito se consolida e a composição corporal muda de fato.',
    online: {months: 6, total: 1500},
    presencial: {months: 6, total: 2100},
    recommended: true,
    includes: [
      'Tudo do Base',
      'Reavaliação de composição corporal',
      'Trabalho comportamental estruturado',
    ],
  },
  {
    level: 'Nível 3',
    name: 'Cume',
    duration: '12 meses',
    summary: 'Um ano inteiro: atravessa férias, lesão, viagem e volta ao eixo.',
    online: {months: 12, total: 2400},
    presencial: {months: 12, total: 3600},
    includes: [
      'Tudo do Rota',
      'Periodização ao longo da temporada',
      'Prioridade na agenda',
    ],
  },
];

const AVULSA_PRICE = 500;
/** Cheapest monthly rate on the ladder, used for the anchor comparison. */
const LOWEST_MONTHLY = 200;

const PILLARS = [
  {
    title: 'Plano individualizado',
    body: 'Cardápio e estratégia pensados para o seu treino, a sua rotina e o seu paladar. Nada de tabela pronta para todo mundo.',
  },
  {
    title: 'Cabeça no jogo',
    body: 'A parte comportamental entra no plano: o que te trava, o que te motiva, e como manter consistência sem culpa.',
  },
  {
    title: 'Ajuste contínuo',
    body: 'Reavaliação a cada 30 dias para corrigir a rota sempre que precisar, no ritmo que a sua vida real permite.',
  },
] as const;

const STEPS = [
  'Você chama no WhatsApp e conta seu objetivo: emagrecimento, performance ou comportamental',
  'Agendamos sua consulta inicial, presencial ou online',
  'Você recebe seu plano e o acompanhamento começa, com ajustes ao longo do caminho',
];

const TESTIMONY = [
  {
    quote:
      '[Inserir trecho real de depoimento via WhatsApp — relato de emagrecimento]',
    attribution: '[Paciente · plano anual]',
  },
  {
    quote:
      '[Inserir trecho real de depoimento via WhatsApp — melhora de performance na corrida]',
    attribution: '[Paciente · plano semestral]',
  },
  {
    quote:
      '[Inserir trecho real de depoimento via WhatsApp — relação com a comida]',
    attribution: '[Paciente · plano trimestral]',
  },
];

const ARCHETYPES = [
  {
    name: 'Quer emagrecer de forma definitiva',
    body: 'Já emagreceu antes e recuperou. O plano trata o que fez você voltar atrás, não apenas o número na balança.',
  },
  {
    name: 'Corre ou treina endurance',
    body: 'A nutrição passa a trabalhar a favor do treino: energia nas sessões longas, recuperação entre elas e ajuste conforme a periodização muda.',
  },
  {
    name: 'Quer parar de fazer dieta',
    body: 'Nutrição comportamental para sair do ciclo de restrição e culpa, construindo algo que se sustenta sem vigilância constante.',
  },
];

const FAQ = [
  {
    q: 'Onde é o atendimento presencial?',
    a: 'Em dois consultórios no Rio de Janeiro: Botafogo e Tijuca. Você escolhe o que for mais prático para a sua rotina.',
  },
  {
    q: 'Moro fora do Rio. Funciona para mim?',
    a: 'Sim. O acompanhamento online atende de qualquer lugar do mundo, com o mesmo plano e a mesma revisão a cada 30 dias.',
  },
  {
    q: 'E se minha rotina for muito corrida?',
    a: 'O plano é construído em torno da sua rotina real, não o contrário. Se a rotina mudar no meio do caminho, o plano muda com ela.',
  },
  {
    q: 'Por que um plano em vez de uma consulta avulsa?',
    a: 'Resultado consistente vem de acompanhamento contínuo. A consulta avulsa serve para uma orientação pontual, sem ajuste ao longo do tempo.',
  },
  {
    q: 'Funciona para quem nunca conseguiu seguir dieta nenhuma?',
    a: 'É justamente o caso mais comum. O foco é sair do ciclo de dietas e construir algo sustentável, incluindo trabalho comportamental.',
  },
  {
    q: 'Serve para quem corre ou pratica esporte de endurance?',
    a: 'Sim. O plano pode ser voltado para performance esportiva, ajustado à sua periodização de treino.',
  },
  {
    q: 'Quanto custa?',
    a: 'Online a partir de 12× R$ 200 e presencial a partir de 12× R$ 300. A consulta avulsa é R$ 500. Todos os valores estão na seção de planos acima.',
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <HStack className="container" justify="between" vAlign="center" paddingBlock={3}>
          <span className="wordmark">Nutricionista {NUTRITIONIST}</span>
          <Cta variant="primary" size="sm">
            <span className="cta-label-long">Agendar consulta</span>
            <span className="cta-label-short">Agendar</span>
          </Cta>
        </HStack>
      </header>

      <main>
        {/* 1 — Above the fold */}
        <Section variant="transparent" className="section-pad">
          {/*
            Argument first in the DOM, media second: that is the reading order we
            want on a phone and the order a screen reader should hear. The
            two-column desktop composition puts the media back on the left with
            `order`, so nothing about the wide layout changes.
          */}
          <div className="container hero-grid">
            <VStack gap={5} vAlign="start" className="hero-rise">
              <p className="kicker">
                Nutrição esportiva e comportamental · Rio de Janeiro
              </p>
              {/* Split so each line can climb separately — see .headline-line. */}
              <Heading level={1} type="display-2">
                <span className="headline-line">No seu ritmo,</span>
                <span className="headline-line">até o topo.</span>
              </Heading>
              <Text type="body" color="secondary" as="p" className="measure">
                Existe diferença entre emagrecer e viver emagrecido. Entre treinar bem
                uma vez e ter performance de verdade. A primeira parte quase qualquer
                dieta resolve por três semanas — a segunda só vem com acompanhamento
                que corrige a rota a cada 30 dias.
              </Text>

              <div className="metric-grid">
                <div className="metric">
                  <div className="metric-key">Presencial</div>
                  <div className="metric-value">Botafogo / Tijuca</div>
                </div>
                <div className="metric">
                  <div className="metric-key">Online</div>
                  <div className="metric-value">mundo todo</div>
                </div>
                <div className="metric">
                  <div className="metric-key">Revisão do plano</div>
                  <div className="metric-value">a cada 30 dias</div>
                </div>
              </div>

              <HStack gap={4} wrap="wrap">
                <Cta variant="primary">Agendar minha avaliação</Cta>
                <Link href="#planos" isStandalone className="cta cta--secondary">
                  Ver os planos
                </Link>
              </HStack>
              <Text type="supporting" color="secondary">
                Sem compromisso — resposta no mesmo dia.
              </Text>
            </VStack>

            <div className="hero-media">
              <div className="hero-image-placeholder">
                <Text type="supporting" color="secondary">
                  [Substituir por foto real: atendimento, consultório ou retrato]
                </Text>
              </div>
              <div className="stat-badge">
                <Text type="body" color="secondary">
                  Mais de <span className="metric-figure">[X]</span> pacientes
                  acompanhados.
                </Text>
              </div>
            </div>
          </div>
        </Section>

        {/* 2 — Lead: the hero's second paragraph, so it sits close to it. */}
        <Section variant="transparent" className="section-pad section-pad--tight">
          <VStack className="container prose-bound" gap={4}>
            <Heading level={2}>Dieta boa é a que você mantém.</Heading>
            <Text type="body" color="secondary" as="p">
              Não adianta o cardápio perfeito no papel se ele não cabe na sua rotina.
              Rotina puxada, pouco tempo e o receio de gastar com algo que não vai
              funcionar — é por isso que a maioria das tentativas para no mês
              seguinte. Não faltou disciplina: faltou um plano que aguentasse a
              semana real.
            </Text>
            <Text type="body" as="p">
              Aqui o plano se ajusta a você, não o contrário.
            </Text>
          </VStack>
        </Section>

        {/* 3 — Act 2 opens: the method */}
        <Section variant="transparent" className="section-pad section-pad--act">
          <div className="container">
            <Heading level={2} className="prose-bound">
              Como a subida funciona
            </Heading>
            <div className="pillars">
              {PILLARS.map((pillar, i) => (
                <div key={pillar.title} className="pillar">
                  <span className="pillar-index">0{i + 1}</span>
                  <Heading level={3}>{pillar.title}</Heading>
                  <Text type="body" color="secondary" as="p">
                    {pillar.body}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 3 — Proof */}
        <Section variant="transparent" className="section-pad">
          <div className="container">
            <Heading level={2} className="prose-bound">
              O que os pacientes contam
            </Heading>
            <div className="testimony-stack" style={{marginTop: 32}}>
              {TESTIMONY.map(item => (
                <blockquote key={item.attribution} className="testimony">
                  <Text type="body" as="p" display="block" className="testimony-quote">
                    {item.quote}
                  </Text>
                  <cite className="testimony-attribution">{item.attribution}</cite>
                </blockquote>
              ))}
            </div>
          </div>
        </Section>

        {/* 4 — Act 3 opens: the case */}
        <Section variant="transparent" className="section-pad section-pad--act">
          <VStack className="container prose-bound" gap={4}>
            <Heading level={2}>O que muda com acompanhamento de verdade</Heading>
            <ul className="divided-list">
              {BENEFITS.map(item => (
                <CheckRow key={item}>{item}</CheckRow>
              ))}
            </ul>
          </VStack>
        </Section>

        {/* 5 — Differentiators */}
        <Section variant="transparent" className="section-pad">
          <div className="container">
            <Heading level={2} className="prose-bound">
              Por que o plano funciona onde a consulta avulsa para
            </Heading>
            <ul className="divided-list two-col-list" style={{marginTop: 24}}>
              {DIFFERENTIATORS.map(item => (
                <CheckRow key={item}>{item}</CheckRow>
              ))}
            </ul>

            <div className="compare-wrap" style={{marginTop: 40}}>
              <table className="compare">
                {/* The column headers are hidden below 640px, so the caption is
                    what tells a screen-reader user what is being compared. */}
                <caption className="visually-hidden">
                  Comparação entre a consulta avulsa e os planos de
                  acompanhamento de 3, 6 e 12 meses
                </caption>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="metric-key" style={{marginBottom: 0}}>
                        Comparação
                      </span>
                    </th>
                    <th scope="col">Consulta avulsa</th>
                    <th scope="col">Plano 3 / 6 / 12 meses</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map(row => (
                    <tr key={row.feature}>
                      <th scope="row">
                        <Text type="body">{row.feature}</Text>
                      </th>
                      {/* data-label surfaces the column header when the table
                          reflows to stacked rows below 640px. */}
                      <td data-label="Consulta avulsa">
                        <span className="compare-no">não</span>
                      </td>
                      <td data-label="Plano">
                        <span className="compare-yes">sim</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Section>

        {/* 6 — How it works */}
        <Section variant="transparent" className="section-pad" id="como-funciona">
          <VStack className="container prose-bound" gap={4}>
            <Heading level={2}>Do primeiro contato ao seu plano</Heading>
            <ul className="divided-list">
              {STEPS.map((step, i) => (
                <li key={step}>
                  <HStack gap={4} vAlign="start">
                    <span className="step-index">0{i + 1}</span>
                    <Text type="body">{step}</Text>
                  </HStack>
                </li>
              ))}
            </ul>
          </VStack>
        </Section>

        {/* 7 — Act 4: the offer, alone, opened by the page's largest interval */}
        <Section variant="muted" className="offer-band" id="planos">
          <div className="container">
            <VStack gap={4} vAlign="start" className="prose-bound">
              <MethodMark />
              <Heading level={2}>Escolha a sua subida</Heading>
              <Text type="body" color="secondary" as="p">
                Cada nível é uma etapa da escalada. Uma consulta avulsa custa{' '}
                {BRL.format(AVULSA_PRICE)} e termina quando você sai da sala — no
                Cume online, o mês sai por {BRL.format(LOWEST_MONTHLY)}, menos da
                metade de uma avulsa, com acompanhamento que não para.
              </Text>
              <Text type="supporting" color="secondary">
                Presencial em Botafogo e Tijuca · Online de qualquer lugar do mundo
              </Text>
            </VStack>

            <RungReveal />
            <div className="rungs">
              {RUNGS.map(rung => (
                <article
                  key={rung.name}
                  className={`rung${rung.recommended ? ' rung--recommended' : ''}`}
                >
                  <div className="rung-head">
                    <span className="metric-key">{rung.level}</span>
                    {rung.recommended && (
                      <span className="plan-badge">o mais escolhido</span>
                    )}
                  </div>

                  <Heading level={3} className="rung-name">
                    {rung.name}
                  </Heading>
                  <div className="rung-duration">{rung.duration}</div>
                  <Text type="body" color="secondary" as="p" className="rung-summary">
                    {rung.summary}
                  </Text>

                  <div className="rung-prices">
                    {rung.flat ? (
                      <div className="rung-price">
                        <div className="metric-key">Consulta</div>
                        <div className="plan-instalment">
                          {BRL.format(rung.flat)}
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="rung-price">
                          <div className="metric-key">Online</div>
                          <div className="plan-instalment">
                            {rung.online!.months}×{' '}
                            {BRL.format(rung.online!.total / rung.online!.months)}
                          </div>
                          <div className="plan-total">
                            total {BRL.format(rung.online!.total)}
                          </div>
                        </div>
                        <div className="rung-price">
                          <div className="metric-key">Presencial</div>
                          <div className="plan-instalment">
                            {rung.presencial!.months}×{' '}
                            {BRL.format(
                              rung.presencial!.total / rung.presencial!.months,
                            )}
                          </div>
                          <div className="plan-total">
                            total {BRL.format(rung.presencial!.total)}
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <ul className="rung-includes">
                    {rung.includes.map(item => (
                      <li key={item}>
                        <Icon icon="check" color="accent" size="sm" />
                        <Text type="supporting">{item}</Text>
                      </li>
                    ))}
                  </ul>

                  <Cta
                    variant={rung.recommended ? 'primary' : 'secondary'}
                    block
                    message={`Olá! Quero saber sobre o ${rung.name} (${rung.duration}).`}
                  >
                    Quero o {rung.name}
                  </Cta>
                </article>
              ))}
            </div>

            <VStack gap={2} vAlign="start" className="prose-bound plan-footer">
              <Text type="supporting" color="secondary">
                Parcelamento no cartão pode incluir juros da máquina. O presencial é
                mais completo por incluir a avaliação física.
              </Text>
            </VStack>
          </div>
        </Section>

        {/* 8 — Act 5 opens: reassurance */}
        <Section variant="transparent" className="section-pad section-pad--act">
          <VStack className="container prose-bound" gap={4}>
            <Heading level={2}>Quem vai te acompanhar</Heading>
            <Text type="body" color="secondary" as="p">
              {NUTRITIONIST} é nutricionista com atuação em emagrecimento, nutrição
              esportiva para corredores e nutrição comportamental. [Inserir formação,
              especialização e anos de experiência.]
            </Text>
            <Text type="body" as="p">
              O acompanhamento é próximo, sem julgamento e pensado para caber na
              rotina que você tem de verdade.
            </Text>
          </VStack>
        </Section>

        {/* 9 — Archetypes */}
        <Section variant="transparent" className="section-pad">
          <div className="container">
            <Heading level={2} className="prose-bound">
              Para quem é esse acompanhamento
            </Heading>
            <div style={{marginTop: 24}}>
              {ARCHETYPES.map(item => (
                <div key={item.name} className="archetype-row">
                  <Heading level={3}>{item.name}</Heading>
                  <Text type="body" color="secondary" as="p">
                    {item.body}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 10 — FAQ */}
        <Section variant="transparent" className="section-pad">
          <VStack className="container prose-bound" gap={4}>
            <Heading level={2}>Perguntas frequentes</Heading>
            <ul className="divided-list">
              {FAQ.map(item => (
                <li key={item.q}>
                  <VStack gap={2}>
                    <Heading level={3}>{item.q}</Heading>
                    <Text type="body" color="secondary" as="p">
                      {item.a}
                    </Text>
                  </VStack>
                </li>
              ))}
            </ul>
          </VStack>
        </Section>

        {/* 11 — The close, reopened at full act distance */}
        <Section variant="transparent" className="section-pad section-pad--act">
          <VStack className="container prose-bound" gap={5} vAlign="start">
            <Heading level={2}>
              Pronto para um acompanhamento que continua depois da primeira semana?
            </Heading>
            <ul className="divided-list">
              <CheckRow>Acompanhamento contínuo, não uma consulta isolada</CheckRow>
              <CheckRow>Presencial ou online</CheckRow>
              <CheckRow>
                Emagrecimento, performance ou nutrição comportamental
              </CheckRow>
            </ul>
            <Cta variant="primary" block>
              Agendar no WhatsApp
            </Cta>
            <Text type="supporting" color="secondary">
              Sem compromisso — resposta no mesmo dia.
            </Text>
          </VStack>
        </Section>
      </main>

      {/* A real landmark: Astryx's Section renders a div, which left the page
          without a contentinfo region. */}
      <footer>
        <Section variant="transparent" padding={0}>
          <div
            className="container footer-grid"
            style={{borderTop: '1px solid var(--color-border)'}}
          >
            <VStack gap={1} vAlign="start">
              <Text type="supporting" color="secondary">
                © {new Date().getFullYear()} Nutricionista {NUTRITIONIST}
              </Text>
              <Text type="supporting" color="secondary">
                [CRN 0000] · Botafogo e Tijuca · Rio de Janeiro
              </Text>
            </VStack>

            {/*
              Deliberately quiet and deliberately not green: the page has one
              action, and a second saturated control here would compete with it.
              These exist so someone who wants to check the practitioner out, or
              who cannot open WhatsApp at all, still has somewhere to go.
            */}
            <nav aria-label="Contato" className="footer-contact">
              <Link
                href={`https://instagram.com/${INSTAGRAM}`}
                isExternalLink
                isStandalone
                className="footer-link"
              >
                @{INSTAGRAM}
              </Link>
              {EMAIL ? (
                <Link href={`mailto:${EMAIL}`} isStandalone className="footer-link">
                  {EMAIL}
                </Link>
              ) : (
                <Text type="supporting" color="secondary">
                  [inserir e-mail de contato]
                </Text>
              )}
            </nav>
          </div>
        </Section>
      </footer>
    </>
  );
}
