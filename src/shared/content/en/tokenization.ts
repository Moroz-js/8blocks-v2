import { withCalendlyUtm } from '@/shared/lib/calendly'

export interface Action {
  label: string
  href: string
}

/** Reference chip after a statement: «EU 2024/2809 ↗». */
export interface SourceLink {
  label: string
  href: string
}

export interface Sourced {
  text: string
  sources?: SourceLink[]
}

/** Table cell: the white lead runs straight into the muted rest («Fixed term, then…»). */
export interface StructureCell {
  lead?: string
  rest?: string
}

export interface StructureCard {
  title: string
  description: string
  /** Back face: «Similar to…». */
  like: string
  /** Back face: «Best for…». */
  bestFor: string
}

export interface StructuresContent {
  title: string
  subtitle?: string
  /** Aria label of a card; `{title}` is replaced with the card title. */
  flip: string
  cards: StructureCard[]
  /** Rows always shown under the cards, one cell per card. */
  rows: StructureCell[][]
  details: {
    title: string
    /** Bulleted columns with a check / warning icon… */
    icon?: 'check' | 'warn'
    lists?: string[][]
    /** …or one text cell per card. */
    cells?: StructureCell[]
  }[]
  /** Detail opened on load. */
  open: number
  badge?: { card: number; label: string; tip: string }
}

export interface StepsContent {
  title: string
  resultLabel?: string
  items: { title: string; text: string; result?: string; action?: Action }[]
}

export type PracticeCaseId = 'lma1' | 'bb1' | 'aspd' | 'wmkt'

export interface PracticeContent {
  title: string
  readMore: string
  cases: {
    id: PracticeCaseId
    kind: string
    read: string
    title: string
    description: string
    grade: string
    score: number
    href: string
  }[]
}

export type TokenizationCountryId = 'germany' | 'switzerland' | 'spain' | 'liechtenstein'

export type InfraLogoId =
  | 'cashlink'
  | 'tangany'
  | 'hauck'
  | 'bitbond'
  | '360x'
  | 'aktionariat'
  | 'taurus'
  | 'six'
  | 'seturionx'
  | 'ursus3'
  | 'onyze'
  | 'tokencity'
  | 'brickken'
  | 'securitize'
  | 'lcx'
  | 'bankfrick'

export interface TokenizationCountryContent {
  /** Country name: navigation column, map marker. */
  name: string
  /** Page name: breadcrumbs, footer («Tokenization in Germany»). */
  label: string
  meta: { title: string; description: string }
  hero: { title: string; description: string; primary: Action; secondary: Action }
  facts: { value: string; label: string; sources?: SourceLink[] }[]
  structures: StructuresContent
  nudge: { title: string; action: Action }
  limits: {
    title: string
    costLabel: string
    docsLabel: string
    items: { cost: string; value: string; text: Sourced; docs: Sourced[] }[]
    note: string
  }
  steps: StepsContent
  infra: {
    title: string
    description: string
    /** `logo` — image; `wordmark` — text set in place of (or next to) the logo. */
    items: { name: string; logo?: InfraLogoId; wordmark?: string; label: string }[]
  }
  role: {
    title: string
    getsTitle: string
    gets: string[]
    roles: { title: string; text: string }[]
    bar: string
    action: Action
  }
  practice: PracticeContent
  office?: {
    city: 'berlin' | 'zug'
    title: string
    address: string
    primary: Action
    map: Action
    more: string
  }
  faq: { title: string; items: { question: string; answer: Sourced }[]; note: string }
  cta: { title: string; description: string; primary: Action; secondary: Action }
  /** Form fields come from the shared contact form content. */
  request: { title: string; description: string; submit: string }
}

export type TokenizationContent = Record<TokenizationCountryId, TokenizationCountryContent>

export const CALL = 'https://calendly.com/care-8blocks/intro'
const call = (placement: string) => withCalendlyUtm(CALL, { utm_medium: 'tokenization', utm_content: placement })
export const CONTACT = '/contact'
export const CHECK = '/product/tokenization-readiness'

const src = {
  eu2809: { label: 'EU 2024/2809', href: 'https://eur-lex.europa.eu/eli/reg/2024/2809/oj/eng' },
  eu1129: { label: 'EU 2017/1129', href: 'https://eur-lex.europa.eu/eli/reg/2017/1129/2026-06-05/eng' },
  mica: { label: 'MiCA', href: 'https://eur-lex.europa.eu/eli/reg/2023/1114/oj/eng' },
  ecsp: { label: 'ECSP', href: 'https://eur-lex.europa.eu/eli/reg/2020/1503/oj/eng' },
  ewpg: { label: 'eWpG', href: 'https://www.gesetze-im-internet.de/ewpg/' },
  bafinWib: 'https://www.bafin.de/EN/Aufsicht/Prospekte/Wertpapiere/Wertpapier-Informationsblaetter/wib_artikel_en.html',
  finsa: { label: 'FinSA', href: 'https://www.finma.ch/en/documentation/legal-basis/laws-and-ordinances/finanzdienstleistungen/' },
  co973d: { label: 'CO Art. 973d', href: 'https://www.droit-bilingue.ch/en-de/2/22/220-973d-1380.html' },
  ley: 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-7053',
  bill: 'https://www.cuatrecasas.com/en/spain/corporate/art/omnibus-draft-bill-capital-markets',
  cnmvRules: 'https://www.cnmv.es/Portal/Sistemas-Multilaterales-Negociacion/Regulacion',
  fmaExempt:
    'https://www.fma-li.li/en/supervision/asset-management-and-markets-division/securities-prospectuses/exemptions-from-the-obligation-to-publish-a-prospectus.html',
  fmaReg: 'https://www.fma-li.li/files/list/fma-wl-2024-1-registrierung-tvtg-en.pdf',
  tvtg: { label: 'TVTG', href: 'https://www.gesetze.li/konso/pdf/2019301000' },
}

const BAFIN_WIB = { label: 'BaFin', href: src.bafinWib }

/** Practice cards shared by the landing and the country pages. */
export const practice: PracticeContent = {
  title: 'From our practice',
  readMore: 'Read',
  cases: [
    {
      id: 'lma1',
      kind: 'RWA audit',
      read: '5 min read',
      title: 'LMA1: a beverage maker’s bond on Polygon',
      description: 'A subordinated bond with a 5% coupon, no SPV and no oracle.',
      grade: 'BB',
      score: 57,
      href: '/audits/lma1-lemonaid-rwa-token-audit',
    },
    {
      id: 'bb1',
      kind: 'Security token',
      read: '5 min read',
      title: 'BB1: Germany’s first security token',
      description: 'The BaFin paperwork is in order, the credit is weak: holders are last in line.',
      grade: 'B',
      score: 44,
      href: '/blog/bb1-bitbond-first-german-security-token',
    },
    {
      id: 'aspd',
      kind: 'RWA audit',
      read: '12 min read',
      title: 'ASPD: a stake in the St. Regis Aspen',
      description: 'A real asset with no reporting since 2017 and thin trading.',
      grade: 'B',
      score: 42,
      href: '/audits/aspd-aspen-coin-rwa-token-audit',
    },
    {
      id: 'wmkt',
      kind: 'Tokenized shares',
      read: '4 min read',
      title: 'WMKT: a real share without a real exit',
      description: 'Issuer price CHF 8.38, best bid CHF 0.10.',
      grade: 'BB',
      score: 50,
      href: '/blog/wmkt-tokenized-shares-audit',
    },
  ],
}

interface StructureOptions {
  ventureCon?: string
  revaluationCon?: string
  badge?: StructuresContent['badge']
  rows?: StructureCell[][]
  open?: number
  subtitle?: string
}

/** Debt / revenue share / equity comparison; country pages and the landing differ only in a few lines. */
export function structures({
  ventureCon = 'Fewer venture investors, and they take more risk',
  revaluationCon = 'Annual revaluation',
  badge,
  rows = [],
  open = 1,
  subtitle,
}: StructureOptions = {}): StructuresContent {
  const broad = 'Venture funds, family offices, platforms, retail investors.'
  return {
    title: 'Three ways to structure a token',
    subtitle,
    flip: 'Flip the “{title}” card',
    cards: [
      {
        title: 'Corporate debt',
        description: 'Interest payments and buyback at par at the end of the term.',
        like: 'Similar to a bank loan\nor a bond.',
        bestFor: 'Best for companies with stable cash flow that need growth capital.',
      },
      {
        title: 'Revenue share',
        description: 'A share of future income, with no collateral and no maturity date.',
        like: 'Similar to preferred shares.',
        bestFor: 'Best for franchises, chains, asset managers and developers.',
      },
      {
        title: 'Equity',
        description: 'A stake in your company, usually through an SPV, plus possible dividends.',
        like: 'Similar to early-stage venture investment.',
        bestFor: 'Best for fast-growing companies with uneven revenue.',
      },
    ],
    rows: [
      ...rows,
      [
        { lead: 'Fixed term', rest: ', then you buy the tokens back at par.' },
        { lead: 'No end date', rest: ' and no repayment.' },
        { lead: 'No end date', rest: ', or until an event such as a listing.' },
      ],
    ],
    details: [
      {
        title: 'Key advantages',
        icon: 'check',
        lists: [
          ['Clear cash flow', 'Familiar, like a loan or a bond', 'Easy to value', 'Suits institutional investors'],
          ['No revenue, no payouts', 'The asset is not transferred to investors'],
          ['No fixed payouts', 'Extra visibility'],
        ],
      },
      {
        title: 'Key challenges',
        icon: 'warn',
        lists: [
          ['Other debt can block the issue', 'Adds to leverage', 'Public financial disclosure'],
          ['External valuation', ventureCon, revaluationCon, 'Provable future cash flows'],
          ['External valuation', ventureCon, revaluationCon],
        ],
      },
      {
        title: 'Who can invest',
        cells: [{ rest: 'Banks, family offices, funds, platforms, retail investors. The widest pool.' }, { rest: broad }, { rest: broad }],
      },
      {
        title: 'Follow-on issues',
        cells: [
          { lead: 'Yes.', rest: ' Issue in series.' },
          { lead: 'No.', rest: ' Each issue dilutes existing investors.' },
          { lead: 'No.', rest: ' Each issue needs a new valuation.' },
        ],
      },
    ],
    open,
    badge,
  }
}

const roleGets = [
  'A business case tested on your real numbers.',
  'A structure that fits your business and your investors.',
  'Payouts your cash flow can sustain.',
  'One team that leads every partner through launch.',
]

const ownershipQa = {
  question: 'Does the token give ownership of the asset itself?',
  answer: {
    text: 'Not unless the structure says so. The investor gets the rights written into the terms of issue: interest, a share of income or a stake in the company. The asset itself stays with the issuer or the SPV.',
  },
}
const controlQa = {
  question: 'Will I keep control of my company?',
  answer: {
    text: 'With corporate debt and revenue share, yes. You keep operations, management and the decision to sell. With equity, investors own a stake, and the terms of issue set their rights.',
  },
}
const costQa = {
  question: 'What does it cost to work with you?',
  answer: {
    text: 'The first 45-minute call is free. The Workshop has a fixed fee, credited in full toward further work. We scope and price the rest around your asset after the Workshop.',
  },
}

const request = {
  title: 'Or leave a request',
  description: 'Tell us about the asset and what you want to finance.',
  submit: 'Send request',
}

const hero = (inName: string, description: string) => ({
  title: `Capital for your business.\nTokenization ${inName}.`,
  description,
  primary: { label: 'Book a free call', href: call('hero') },
  secondary: { label: '3-minute check', href: CHECK },
})

const cta = (inName: string) => ({
  title: `Find out whether tokenization ${inName} fits you.`,
  description:
    'Tell us about the asset and the goal on a free 45-minute call. We’ll tell you whether it fits and which structure to start with.',
  primary: { label: 'Book a free call', href: call('final_cta') },
  secondary: { label: '3-minute check', href: CHECK },
})

const role = (inName: string, roles: { title: string; text: string }[], bar: string) => ({
  title: `How 8Blocks helps with an issue ${inName}`,
  getsTitle: 'What you get from 8Blocks',
  gets: roleGets,
  roles,
  bar,
  action: { label: 'Contact us', href: CONTACT },
})

const nudge = { title: 'Not sure which structure fits?', action: { label: 'Take the 3-minute readiness check', href: CHECK } }
const limitsLabels = {
  title: 'Two routes, depending on issue size',
  costLabel: 'Estimated launch cost:',
  docsLabel: 'Documents:',
  note: 'Estimates include lawyers, SPV, platform, KYC/AML and regulator fees.',
}
const faqNote =
  'General information, not investment or legal advice. Thresholds, costs and timelines are indicative as of November 2026.'
const meta = (inName: string, description: string) => ({ title: `Tokenization ${inName}: raise capital against your asset`, description })

export const tokenization: TokenizationContent = {
  germany: {
    name: 'Germany',
    label: 'Tokenization in Germany',
    meta: meta(
      'in Germany',
      'Issue digital securities under German law with a BaFin-licensed registrar: up to €12M without a full prospectus, 2–4 months to launch.',
    ),
    hero: hero('in Germany', 'Issue digital securities under German law with a BaFin-licensed registrar.'),
    facts: [
      { value: '€12M', label: 'Without a full prospectus, per 12 months', sources: [src.eu2809] },
      { value: '2–4 months', label: 'Typical time to launch' },
      { value: '€50–150K', label: 'Estimated launch cost with a registrar and WIB' },
      { value: 'eWpG', label: 'Legal basis', sources: [src.ewpg] },
    ],
    structures: structures({
      ventureCon: 'Narrow pool: venture investors only',
      badge: {
        card: 0,
        label: 'Best for Germany',
        tip: 'Germany suits bonds placed through EU banks. A licensed registrar keeps the register, and up to €12M you only need a 3-page WIB.',
      },
    }),
    nudge,
    limits: {
      ...limitsLabels,
      items: [
        {
          cost: '€50–150K',
          value: 'Up to €12M',
          text: {
            text: 'A private placement needs no information sheet: fewer than 150 retail investors per country or a ticket from €100K.',
            sources: [src.eu1129],
          },
          docs: [
            { text: 'Terms of issue (Emissionsbedingungen).' },
            { text: 'WIB: up to 3 A4 pages, approved by BaFin.', sources: [BAFIN_WIB] },
            { text: 'BaFin notification of the planned issue.' },
          ],
        },
        {
          cost: '€150–300K+',
          value: 'No limit',
          text: { text: 'Larger public offerings usually require a prospectus.', sources: [src.eu1129] },
          docs: [
            { text: 'Terms of issue (Emissionsbedingungen).' },
            { text: 'Full prospectus for the public offering.' },
            { text: 'BaFin notification of the planned issue.' },
          ],
        },
      ],
    },
    steps: {
      title: '2–4 months.\nFrom business goal to issue',
      items: [
        {
          title: 'Define the instrument',
          text: 'Decide what the investor gets: a bond, a share, a fund unit or another asset. Separate the securities regime from MiCA.',
        },
        { title: 'Prepare the issuer', text: 'Choose a GmbH, AG or SPV. Fix the cash flows, obligations and investor terms.' },
        {
          title: 'Appoint a registrar',
          text: 'Choose a licensed provider, agree on the register and deposit the Emissionsbedingungen.',
        },
        {
          title: 'Prepare the documents',
          text: 'Notify BaFin of the planned issue. Decide whether you need a WIB or a prospectus and complete the procedures.',
        },
        {
          title: 'Run the placement',
          text: 'Set up KYC/AML, investor restrictions, payments and placement. Issue and distribute the tokens.',
        },
        {
          title: 'Service the instrument',
          text: 'Custody, payouts, reporting and register updates. A secondary market is a separate option, not a liquidity guarantee.',
        },
      ],
    },
    infra: {
      title: 'The infrastructure is already there',
      description: 'Specialist providers cover the register, issuance, custody and secondary trading.',
      items: [
        { name: 'Cashlink', logo: 'cashlink', label: 'Digital securities\ninfrastructure' },
        { name: 'Tangany', logo: 'tangany', label: 'Digital assets\ncustody' },
        { name: 'Hauck Aufhäuser Digital Custody', logo: 'hauck', wordmark: 'Hauck Aufhäuser\nDigital Custody', label: 'Custody\ninfrastructure' },
        { name: 'Bitbond', logo: 'bitbond', label: 'Tokenization\ntechnology' },
        { name: '360X', logo: '360x', label: 'Secondary\ntrading' },
      ],
    },
    role: role(
      'in Germany',
      [
        { title: 'Lawyer’s role', text: 'The lawyer confirms the legal route and prepares the documents for BaFin.' },
        { title: 'Registrar’s role', text: 'A licensed registrar keeps the token register.' },
        { title: 'Custodian’s role', text: 'A licensed custodian holds the tokens.' },
        { title: 'Platform’s role', text: 'The platform runs KYC/AML and the placement.' },
      ],
      'Your issue in Germany, backed by our Berlin office.',
    ),
    practice,
    office: {
      city: 'berlin',
      title: 'In-person consultation\nat our Berlin office or online.',
      address: 'Neumannstrasse 135, 13189 Berlin',
      primary: { label: 'Book a meeting', href: CONTACT },
      map: { label: 'Open in maps', href: 'https://www.google.com/maps/search/?api=1&query=Neumannstrasse+135,+13189+Berlin' },
      more: '+8',
    },
    faq: {
      title: 'What to know before\nissuing in Germany',
      items: [
        {
          question: 'Does the issuer need its own BaFin licence?',
          answer: {
            text: 'Usually not. The issuer appoints a licensed registrar, and the BaFin licence is needed for keeping the register. An issuer that appoints no registrar becomes the registrar itself and must get the licence. That is why most issuers appoint a licensed provider.',
            sources: [
              {
                label: 'BaFin',
                href: 'https://www.bafin.de/EN/Aufsicht/FinTech/Geschaeftsmodelle/DLT_Blockchain_Krypto/Kryptowertpapierregisterfuehrung/Wertapierregister_node_en.html',
              },
            ],
          },
        },
        ownershipQa,
        controlQa,
        {
          question: 'Can a token be issued without a full prospectus?',
          answer: {
            text: 'Yes, in many cases. Up to €12M per 12 months, a three-page securities information sheet (WIB) replaces the prospectus. A private placement needs neither: fewer than 150 retail investors per country or a ticket from €100K. Your lawyer confirms the exact route.',
            sources: [{ label: 'BaFin WIB', href: src.bafinWib }, src.eu2809],
          },
        },
        {
          question: 'How do securities differ from MiCA tokens?',
          answer: {
            text: 'If a token gives rights like a bond, a share or a fund unit, it is a security: in Germany it is issued under the eWpG and securities market rules. MiCA covers crypto-assets that are not financial instruments.',
            sources: [src.ewpg, src.mica],
          },
        },
        {
          question: 'Can retail investors take part?',
          answer: {
            text: 'Yes. That requires a WIB or a prospectus. The regime depends on the size and structure of the issue.',
            sources: [BAFIN_WIB],
          },
        },
        {
          question: 'Will the token have a liquid secondary market?',
          answer: {
            text: 'Not guaranteed. Secondary trading is possible on specialist venues, but liquidity depends on demand for the specific instrument.',
          },
        },
        costQa,
      ],
      note: faqNote,
    },
    cta: cta('in Germany'),
    request,
  },

  switzerland: {
    name: 'Switzerland',
    label: 'Tokenization in Switzerland',
    meta: meta(
      'in Switzerland',
      'Issue digital securities under Switzerland’s dedicated blockchain law: up to CHF 8M without a prospectus, 1–3 months to launch.',
    ),
    hero: hero('in Switzerland', 'Issue digital securities under Switzerland’s dedicated blockchain law.'),
    facts: [
      { value: 'CHF 8M', label: 'Without a prospectus, per 12 months', sources: [src.finsa] },
      { value: '1–3 months', label: 'Typical time to launch' },
      { value: 'CHF 40–120K', label: 'Estimated launch cost' },
      { value: 'DLT Act', label: 'Legal basis', sources: [src.co973d] },
    ],
    structures: structures({
      badge: {
        card: 2,
        label: 'Best for Switzerland',
        tip: 'Swiss law lets a company issue shares directly as ledger-based securities, with no FINMA approval of the issue.',
      },
    }),
    nudge,
    limits: {
      ...limitsLabels,
      items: [
        {
          cost: 'CHF 40–120K',
          value: 'Up to CHF 8M',
          text: {
            text: 'No prospectus up to CHF 8M per 12 months, for professional investors only, for fewer than 500 investors or with a ticket from CHF 100K.',
            sources: [src.finsa],
          },
          docs: [
            { text: 'Articles of association allowing ledger-based securities.' },
            { text: 'Registration terms for the securities ledger.' },
            { text: 'No FINMA approval needed for the issue itself.' },
          ],
        },
        {
          cost: 'CHF 200K+',
          value: 'No limit',
          text: {
            text: 'Larger public offerings need a prospectus. It is approved by a review body such as SIX Exchange Regulation or BX, not by FINMA.',
            sources: [src.finsa],
          },
          docs: [
            { text: 'Articles of association allowing ledger-based securities.' },
            { text: 'Registration terms for the securities ledger.' },
            { text: 'Prospectus approved by a FinSA review body.' },
          ],
        },
      ],
    },
    steps: {
      title: '1–3 months.\nFrom business goal to issue',
      items: [
        { title: 'Set up the company', text: 'Register an AG, GmbH or SPV. An AG needs capital from CHF 100K, a GmbH from CHF 20K.' },
        { title: 'Amend the articles', text: 'Allow ledger-based shares in the articles and approve the registration terms.' },
        {
          title: 'Choose the ledger',
          text: 'Appoint a securities ledger that meets the four legal requirements: holder control, integrity, transparency and minimum content.',
        },
        {
          title: 'Settle the prospectus question',
          text: 'No prospectus up to CHF 8M per 12 months, with fewer than 500 investors or a ticket from CHF 100K. Otherwise a review body approves it.',
        },
        {
          title: 'Issue through a platform',
          text: 'Place the tokens through a platform such as Aktionariat and keep the share register: a token transfer alone does not confer shareholder rights.',
        },
        {
          title: 'Cover AML and listing',
          text: 'Join an SRO or get a FINMA licence for VASP activity. Listing is optional, for example on SeturionX (formerly BX Digital).',
        },
      ],
    },
    infra: {
      title: 'The infrastructure is already there',
      description:
        'Specialist providers cover the ledger, issuance, custody and trading. Most issues use the CMTA token standard (CMTAT).',
      items: [
        { name: 'Aktionariat', logo: 'aktionariat', label: 'Tokenization\nplatform' },
        { name: 'Taurus', logo: 'taurus', label: 'Digital assets\ninfrastructure' },
        { name: 'Sygnum', wordmark: 'Sygnum', label: 'Digital assets\nbank' },
        { name: 'SIX Digital Exchange', logo: 'six', label: 'Digital securities\nexchange' },
        { name: 'SeturionX', logo: 'seturionx', label: 'DLT venue\n(formerly BX Digital)' },
      ],
    },
    role: role(
      'in Switzerland',
      [
        { title: 'Lawyer’s role', text: 'The lawyer confirms the legal route and the prospectus exemption.' },
        { title: 'Ledger’s role', text: 'The ledger provider keeps the securities ledger.' },
        { title: 'Custodian’s role', text: 'A licensed custodian holds the tokens.' },
        { title: 'Platform’s role', text: 'The platform runs KYC/AML and the placement.' },
      ],
      'Your issue in Switzerland, backed by our Zug office.',
    ),
    practice,
    office: {
      city: 'zug',
      title: 'In-person consultation\nat our Zug office or online.',
      address: 'Baarerstrasse 43, 6300 Zug, Switzerland',
      primary: { label: 'Book a meeting', href: CONTACT },
      map: {
        label: 'Open in maps',
        href: 'https://www.google.com/maps/search/?api=1&query=Baarerstrasse+43,+6300+Zug,+Switzerland',
      },
      more: '+8',
    },
    faq: {
      title: 'What to know before\nissuing in Switzerland',
      items: [
        {
          question: 'Does FINMA need to approve the issue?',
          answer: {
            text: 'No. In Switzerland the token is the security itself, a ledger-based security under the DLT Act, and FINMA does not approve the issue. FINMA is involved through the prospectus rules, AML and trading venue licences.',
            sources: [src.co973d, { label: 'FINMA', href: 'https://www.finma.ch/en/authorisation/self-regulatory-organisations-sros/' }],
          },
        },
        ownershipQa,
        controlQa,
        {
          question: 'Can a token be issued without a prospectus?',
          answer: {
            text: 'Yes, in many cases: up to CHF 8M per 12 months, offers to professional investors only, to fewer than 500 investors or with a ticket from CHF 100K. If a prospectus is needed, a review body such as SIX Exchange Regulation or BX approves it. Your lawyer confirms the exact route.',
            sources: [src.finsa],
          },
        },
        {
          question: 'Can retail investors take part?',
          answer: {
            text: 'Yes. Within the exemptions no prospectus is needed. A larger public offer to retail investors needs a prospectus approved by a review body.',
          },
        },
        {
          question: 'Will the token have a liquid secondary market?',
          answer: {
            text: 'Not guaranteed. BX Digital, now SeturionX, became Switzerland’s first FINMA-licensed DLT venue in 2025, but liquidity depends on demand for the specific instrument.',
            sources: [{ label: 'FINMA', href: 'https://www.finma.ch/en/news/2025/03/20250318-mm-dlt-handelssystem/' }],
          },
        },
        costQa,
      ],
      note: faqNote,
    },
    cta: cta('in Switzerland'),
    request,
  },

  spain: {
    name: 'Spain',
    label: 'Tokenization in Spain',
    meta: meta(
      'in Spain',
      'Issue digital securities under Spain’s blockchain securities law: up to €8M without a prospectus (€12M planned), 2–4 months to launch.',
    ),
    hero: hero('in Spain', 'Issue digital securities under Spain’s blockchain securities law.'),
    facts: [
      { value: '€8M', label: 'Without a prospectus (€12M planned)', sources: [{ label: 'Draft bill', href: src.bill }] },
      { value: '2–4 months', label: 'Typical time to launch' },
      { value: '€30–120K', label: 'Estimated launch cost' },
      { value: 'Ley 6/2023', label: 'Legal basis', sources: [{ label: 'BOE', href: src.ley }] },
    ],
    structures: structures({
      badge: {
        card: 1,
        label: 'Best for Spain',
        tip: 'In Spain, tokenized real estate most often gives investors income tied to project results, through participating loans or similar securities.',
      },
    }),
    nudge,
    limits: {
      ...limitsLabels,
      items: [
        {
          cost: '€30–120K',
          value: 'Up to €8M',
          text: {
            text: 'No prospectus needed today. A March 2026 draft bill raises the limit to €12M. Retail investors usually come in through a licensed ESI or an ECSP crowdfunding platform, up to €5M.',
            sources: [
              { label: 'CNMV', href: src.cnmvRules },
              src.ecsp,
            ],
          },
          docs: [
            { text: 'Issue document (documento de emisión).' },
            { text: 'Agreement with an ERIR and a technical platform.' },
            { text: 'Registration of the issue with the ERIR.' },
          ],
        },
        {
          cost: '€150K+',
          value: 'No limit',
          text: { text: 'Larger public offerings need a CNMV-approved prospectus.' },
          docs: [
            { text: 'Issue document (documento de emisión).' },
            { text: 'Agreement with an ERIR and a technical platform.' },
            { text: 'CNMV-approved prospectus.' },
          ],
        },
      ],
    },
    steps: {
      title: '2–4 months.\nFrom business goal to issue',
      items: [
        {
          title: 'Set up an SPV',
          text: 'Register an SL or SA and choose the instrument. For real estate the most popular model is participating loans or similar securities.',
        },
        { title: 'Prepare the issue document', text: 'Draft the documento de emisión with investor rights, payouts and terms.' },
        {
          title: 'Appoint an ERIR',
          text: 'Sign with an ERIR and a technical platform. The CNMV keeps the public ERIR register; Ursus-3 Capital was the first entry.',
        },
        {
          title: 'Settle the prospectus question',
          text: 'Today no prospectus is needed up to €8M, and the draft bill raises the threshold to €12M. Until it passes, confirm the limit with the CNMV.',
        },
        {
          title: 'Register and issue',
          text: 'Register the issue with the ERIR and place the tokens. Reental, for example, raised €322,500 with a €100 minimum ticket.',
        },
        {
          title: 'Open secondary trading',
          text: 'Trading is possible under the DLT Pilot: Securitize holds CNMV approval for a DLT trading and settlement system.',
        },
      ],
    },
    infra: {
      title: 'The infrastructure is already there',
      description: 'Specialist providers cover the DLT register (ERIR), issuance, custody and secondary trading.',
      items: [
        { name: 'Ursus-3 Capital', logo: 'ursus3', label: 'Registered\nERIR' },
        { name: 'Onyze', logo: 'onyze', label: 'Digital assets\ncustody' },
        { name: 'Token City', logo: 'tokencity', label: 'Tokenization\nplatform' },
        { name: 'Brickken', logo: 'brickken', label: 'Tokenization\ntechnology' },
        { name: 'Securitize', logo: 'securitize', label: 'DLT trading\nand settlement' },
      ],
    },
    role: role(
      'in Spain',
      [
        { title: 'Lawyer’s role', text: 'The lawyer confirms the legal route and prepares the documents for the CNMV.' },
        { title: 'ERIR’s role', text: 'A registered ERIR keeps the issue’s DLT register.' },
        { title: 'Custodian’s role', text: 'A licensed custodian holds the tokens.' },
        { title: 'Platform’s role', text: 'The platform runs KYC/AML and the placement.' },
      ],
      'Your issue in Spain, backed by our team.',
    ),
    practice,
    faq: {
      title: 'What to know before\nissuing in Spain',
      items: [
        {
          question: 'Does the issuer need its own licence?',
          answer: {
            text: 'No. Under Ley 6/2023 the issuer appoints one or more registered entities (ERIR) that keep the issue’s DLT register. The CNMV keeps their public list.',
            sources: [
              { label: 'Ley 6/2023', href: src.ley },
              { label: 'CNMV', href: 'https://www.cnmv.es/portal/Consultas/ERIR' },
            ],
          },
        },
        ownershipQa,
        controlQa,
        {
          question: 'Can a token be issued without a prospectus?',
          answer: {
            text: 'Yes, in many cases. Offers up to €8M are exempt today, and a March 2026 draft bill raises the EU limit to €12M per 12 months. Your lawyer confirms the current limit with the CNMV.',
            sources: [
              { label: 'CNMV', href: src.cnmvRules },
              { label: 'Draft bill', href: src.bill },
            ],
          },
        },
        {
          question: 'How do securities differ from MiCA tokens?',
          answer: {
            text: 'If a token gives rights like a bond, a share or a participating loan, it is a security: in Spain it is issued under Ley 6/2023 and securities market rules. MiCA covers crypto-assets that are not financial instruments.',
            sources: [{ label: 'Ley 6/2023', href: src.ley }, src.mica],
          },
        },
        {
          question: 'Can retail investors take part?',
          answer: {
            text: 'Yes. Retail investors usually come in through a licensed investment firm (ESI) or an ECSP crowdfunding platform, up to €5M. Some issues start from €100 per investor.',
            sources: [src.ecsp],
          },
        },
        {
          question: 'Will the token have a liquid secondary market?',
          answer: {
            text: 'Not guaranteed. Trading is possible under the DLT Pilot, for example through Securitize, but liquidity depends on demand for the specific instrument.',
            sources: [{ label: 'CNMV', href: 'https://www.cnmv.es/portal/gpage?id=TRD&lang=es' }],
          },
        },
        costQa,
      ],
      note: faqNote,
    },
    cta: cta('in Spain'),
    request,
  },

  liechtenstein: {
    name: 'Liechtenstein',
    label: 'Tokenization in Liechtenstein',
    meta: meta(
      'in Liechtenstein',
      'Issue in Liechtenstein with one prospectus valid across the EEA: up to €8M without a prospectus, 2–5 months to launch.',
    ),
    hero: hero('in Liechtenstein', 'Issue in Liechtenstein with one prospectus valid across the whole EEA.'),
    facts: [
      { value: '€8M', label: 'Without a prospectus (€12M planned)', sources: [{ label: 'FMA', href: src.fmaExempt }] },
      { value: '2–5 months', label: 'Typical time to launch' },
      { value: 'CHF 60–150K', label: 'Estimated launch cost' },
      { value: 'TVTG', label: 'Legal basis', sources: [src.tvtg] },
    ],
    structures: structures(),
    nudge,
    limits: {
      ...limitsLabels,
      items: [
        {
          cost: 'CHF 60–150K',
          value: 'Up to €8M',
          text: {
            text: 'No prospectus needed. The limit rises to €12M once the EU Listing Act enters EEA law. No basic information is needed up to CHF 5M or with fewer than 150 buyers.',
            sources: [{ label: 'FMA', href: src.fmaExempt }, src.tvtg],
          },
          docs: [
            { text: 'Basic information (Grundlageninformation), not reviewed by the FMA.' },
            { text: 'FMA notification before each issue.' },
            { text: 'Token issuer registration if you issue for third parties.', sources: [{ label: 'FMA', href: src.fmaReg }] },
          ],
        },
        {
          cost: 'CHF 200K+',
          value: 'No limit',
          text: { text: 'An FMA-approved prospectus can be passported to all 30 EEA countries.' },
          docs: [
            { text: 'Basic information (Grundlageninformation).' },
            { text: 'FMA-approved prospectus.' },
            { text: 'EEA passporting notification.' },
          ],
        },
      ],
    },
    steps: {
      title: '2–5 months.\nFrom business goal to issue',
      items: [
        { title: 'Define the token type', text: 'Decide whether it is a security, a MiCA crypto-asset or another right. The TVTG covers them all.' },
        {
          title: 'Define your TVTG role',
          text: 'Issuing for third parties requires token issuer registration with CHF 50–250K of capital. For your own tokens, notifying the FMA is enough.',
        },
        {
          title: 'Prepare the basic information',
          text: 'Prepare the Grundlageninformation. The FMA does not approve it, but it must be notified before each issue.',
        },
        {
          title: 'Settle the prospectus question',
          text: 'Security tokens above €8M need an FMA-approved prospectus. The limit rises to €12M once the EU rule enters EEA law.',
        },
        {
          title: 'Issue on a TT system',
          text: 'Issue the tokens on a TT system and arrange custody and secondary trading through LCX, Bank Frick or partners.',
        },
        {
          title: 'Passport across the EEA',
          text: 'File the passporting notification, and the approved prospectus applies in all 30 EEA countries.',
        },
      ],
    },
    infra: {
      title: 'The infrastructure is already there',
      description: 'Registered TT service providers cover issuance, custody and secondary trading.',
      items: [
        { name: 'LCX', logo: 'lcx', label: 'Exchange and\ntokenization' },
        { name: 'Bank Frick', logo: 'bankfrick', label: 'Digital assets\nbank and custody' },
        { name: 'Token Factory', wordmark: 'Token Factory', label: 'Tokenization\nplatform' },
      ],
    },
    role: role(
      'in Liechtenstein',
      [
        { title: 'Lawyer’s role', text: 'The lawyer confirms the legal route and prepares the documents for the FMA.' },
        { title: 'Token issuer’s role', text: 'A registered token issuer runs the issue under the TVTG.' },
        { title: 'Custodian’s role', text: 'A licensed custodian holds the tokens.' },
        { title: 'Platform’s role', text: 'The platform runs KYC/AML and the placement.' },
      ],
      'Your issue in Liechtenstein, backed by our team.',
    ),
    practice,
    faq: {
      title: 'What to know before\nissuing in Liechtenstein',
      items: [
        {
          question: 'Does the issuer need its own FMA registration?',
          answer: {
            text: 'Only if it issues tokens for third parties: then it registers as a token issuer with CHF 50–250K of capital depending on volume, and the FMA decides within three months of a complete filing. An issuer of its own tokens notifies the FMA and publishes the basic information.',
            sources: [{ label: 'FMA', href: src.fmaReg }],
          },
        },
        ownershipQa,
        controlQa,
        {
          question: 'Can a token be issued without a prospectus?',
          answer: {
            text: 'Yes, in many cases. Security tokens up to €8M need no prospectus, and the limit rises to €12M once the EU Listing Act enters EEA law. No basic information is needed up to CHF 5M or with fewer than 150 buyers. Your lawyer confirms the exact route.',
            sources: [{ label: 'FMA', href: src.fmaExempt }, src.eu2809],
          },
        },
        {
          question: 'How do securities differ from MiCA tokens?',
          answer: {
            text: 'The TVTG covers any token and its providers. If the token is a security, EU prospectus rules apply on top. MiCA covers crypto-assets that are not financial instruments.',
            sources: [{ label: 'TVTG', href: 'https://www.fma-li.li/en/supervision-regulation/fintech/tvtg' }, src.mica],
          },
        },
        {
          question: 'Can retail investors take part?',
          answer: {
            text: 'Yes. A larger public offer needs an FMA-approved prospectus, which can be passported to all 30 EEA countries.',
            sources: [src.eu1129],
          },
        },
        {
          question: 'Will the token have a liquid secondary market?',
          answer: {
            text: 'Not guaranteed. Secondary trading is possible through LCX, Bank Frick or partners, but liquidity depends on demand for the specific instrument.',
          },
        },
        costQa,
      ],
      note: faqNote,
    },
    cta: cta('in Liechtenstein'),
    request,
  },
}
