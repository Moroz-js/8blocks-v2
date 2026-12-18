import { withCalendlyUtm } from '@/shared/lib/calendly'
import { practice, structures, type PracticeContent, type StepsContent, type StructuresContent } from './tokenization'

interface Action {
  label: string
  href: string
}

export type CountryId = 'uk' | 'eu' | 'ch' | 'kz' | 'ae' | 'jp' | 'sg' | 'us' | 'vg' | 'de' | 'es' | 'li' | 'fr' | 'no'

/** A map marker: a link to its own page, or a summary in a dialog (paragraphs or labelled rows). */
export interface Jurisdiction {
  name: string
  href?: string
  paragraphs?: string[]
  rows?: [label: string, value: string][]
}

export interface DigitalAssetsContent {
  meta: { title: string; description: string }
  /** `md` — a smaller title for the longer Russian wording. */
  hero: { title: string; action: Action; titleSize?: 'lg' | 'md' }
  compare: {
    title: string
    /** Muted second line of the title. */
    accent: string
    caption: string
    columns: string[]
    rows: { label: string; values: string[] }[]
  }
  structures: StructuresContent
  jurisdictions: {
    title: string
    /** Line under the map: white lead, muted rest. */
    summary: { lead: string; rest: string }
    close: string
    /** Footnote of the row summaries. */
    note: string
    countries: Record<CountryId, Jurisdiction>
  }
  market: {
    source: string
    lead: { place: string; date: string; title: string; description: string; href: string }
    items: { place: string; date: string; title: string; description: string; href: string }[]
  }
  depths: {
    title: string
    badge: string
    labels: { provide: string; executes: string; ends: string }
    action: Action
    items: { title: string; subtitle: string; provide: string; executes: string; ends: string }[]
  }
  steps: StepsContent
  practice: PracticeContent
  blocks: { title: string; items: { title: string; description: string }[] }
  check: { title: string; chips: string[]; action: Action }
  faq: { title: string; items: { question: string; answer: string }[]; footer: { text: string; link: string; href: string } }
}

const CALL = 'https://calendly.com/care-8blocks/intro'
const call = (placement: string) => withCalendlyUtm(CALL, { utm_medium: 'digital_assets', utm_content: placement })
const CHECK = '/product/tokenization-readiness'
const DUBAI_SOURCE =
  'https://dubailand.gov.ae/en/news-media/dld-launches-the-mena-s-first-tokenized-real-estate-project-through-the-prypco-mint-platform'

export const digitalAssets: DigitalAssetsContent = {
  meta: {
    title: 'Turn a real asset into a financing instrument',
    description:
      'For owners of established businesses and real assets. We check whether your property, receivables or fund interests can support fractional investment — and design the structure only if the numbers work.',
  },
  hero: {
    title: 'Raise capital by tokenizing\nan asset. Without selling it\nor losing control.',
    action: { label: 'Book a call', href: call('hero') },
  },
  compare: {
    title: 'Raising €6M in Europe:',
    accent: 'tokenization and the alternatives',
    caption: 'Raising €6M in Europe: tokenization compared with selling equity, issuing bonds and a bank loan',
    columns: ['Asset tokenization (RWA)', 'Selling equity', 'Issuing bonds', 'Bank loan'],
    rows: [
      { label: 'Timeline', values: ['3–5 months', '6–9 months', '4–8 months', '6–10 weeks'] },
      { label: 'Rate', values: ['2–9% a year', '20–30% a year investor return', '7–9% a year', '4–5% a year'] },
      {
        label: 'Costs',
        values: ['€240–420k,\nplus €30–60k a year', '€450–800k', '€350–600k one-off,\nplus €40–80k a year', '€60–150k'],
      },
      {
        label: 'Collateral',
        values: ['Not required,\nbut lowers the rate noticeably', 'Investors get\nrights and control', 'Not required', 'Collateral of\n€8–12M required'],
      },
    ],
  },
  structures: structures({
    open: 0,
    subtitle: 'The asset stays with you. The structure defines what investors buy.',
    revaluationCon: 'A partner for annual revaluation',
    rows: [
      [
        { lead: '€240–420k', rest: ' to launch,\nplus €30–60k a year.' },
        { lead: '€300–540k', rest: ' to launch,\nplus €40–80k a year.' },
        { lead: '€500–850k', rest: ' to launch,\nplus €40–100k a year.' },
      ],
      [
        { lead: '3–5 months', rest: ' from kickoff to issuance.' },
        { lead: '3–6 months', rest: ' from kickoff to issuance.' },
        { lead: '4–8 months', rest: ' from kickoff to issuance.' },
      ],
    ],
  }),
  jurisdictions: {
    title: 'Where RWA tokens can be issued',
    summary: {
      lead: 'There is no single “RWA law”.',
      rest: 'Every country has its own rules on securities, funds and digital assets.',
    },
    close: 'Close',
    note: 'As of 1 December 2026. A reference summary, not legal advice: check with local counsel before a transaction.',
    countries: {
      us: {
        name: 'United States',
        rows: [
          ['Legal basis', 'Securities Act 1933 and Exchange Act 1934: a tokenized security is still a security (the Howey test applies to other tokens); SEC statement on tokenized securities (28 January 2026).'],
          ['Raising without a prospectus', 'Reg D 506(b)/(c): no cap on the amount (506(c) accredited investors only; 506(b) up to 35 non-accredited sophisticated investors). Reg A+: Tier 1 up to $20M, Tier 2 up to $75M in 12 months (SEC qualification). Reg CF up to $5M in 12 months.'],
          ['Regulator', 'SEC; FINRA; the states (except covered offerings); CFTC for commodity tokens.'],
          ['Other exemptions', 'Reg S for offerings outside the US; Reg D 506(b) without general solicitation, 506(c) with advertising and investor verification.'],
          ['Token model', 'Issuer model (the token is the security, the register on-chain) or third-party model (custodial or synthetic), per the SEC statement of January 2026; holders are usually recorded through a transfer agent.'],
          ['Licences and infrastructure', 'Secondary trading through ATSs and broker-dealers; Rule 144 resale limits for Reg D.'],
          ['Non-security tokens', 'GENIUS Act (stablecoins, 2025). Proposed Regulation Crypto Assets (August 2026): $5M over 4 years and $75M in 12 months for crypto assets sold under investment contracts; it does not cover tokenized securities.'],
          ['New in 2025–2026', 'SEC token taxonomy (17 March 2026); Innovation Exemption (17 September 2026) for trading tokenized NMS stocks; Regulation Crypto Assets still a proposal (comments until 20 October 2026).'],
        ],
      },
      uk: {
        name: 'United Kingdom',
        rows: [
          ['Legal basis', 'FSMA 2000: a tokenized security is still a security. Public offers follow the Public Offers and Admissions to Trading Regulations 2024 (POATRs) from 19 January 2026. The Property (Digital Assets etc.) Act 2025 recognises digital assets as property. Digital Securities Sandbox.'],
          ['Raising without a prospectus', 'Up to £5M in 12 months (was €8M). Retail offers above £5M off-exchange go only through a regulated Public Offer Platform (POP).'],
          ['Regulator', 'FCA; Bank of England (Digital Securities Sandbox).'],
          ['Other exemptions', 'Qualified investors; fewer than 150 persons in the UK; denomination from £50k; offers to existing shareholders of a private company; up to £1M no equal-disclosure requirement.'],
          ['Token model', 'No dedicated law on tokenized securities: the form follows company law. Digital assets are recognised as a distinct kind of property (2025 Act).'],
          ['Licences and infrastructure', 'Promotion only through an authorised person (financial promotion regime); intermediaries need FCA authorisation; DLT infrastructure through the DSS.'],
          ['Non-security tokens', 'The FCA is building a separate cryptoasset regime; stablecoins will get their own.'],
          ['New in 2025–2026', 'POATRs and PRM took effect on 19 January 2026: a general ban on public offers of securities without an exemption. A prospectus is now needed only for admission to a regulated market.'],
        ],
      },
      no: {
        name: 'Norway',
        rows: [
          ['Legal basis', 'No dedicated tokenization law: the Securities Trading Act (verdipapirhandelloven) plus the EU Prospectus Regulation through the EEA; MiCA through the Cryptoasset Act (from 1 July 2025).'],
          ['Raising without a prospectus', 'Up to €1M without a prospectus; €1–12M needs a national prospectus (Prop. 104 LS, previously €1–8M); from €12M an EEA prospectus.'],
          ['Regulator', 'Finanstilsynet.'],
          ['Other exemptions', 'The standard Prospectus Regulation exemptions: qualified investors; fewer than 150 persons; ticket from €100k.'],
          ['Token model', 'Technology-neutral: the token must represent the security correctly. CSD recording (Euronext Securities Oslo) and use of the DLT Pilot Regime through the EEA are confirmed per transaction.'],
          ['Licences and infrastructure', 'Investment services under MiFID II; CASP under MiCA (first licences in 2026, transition until 30 June 2026).'],
          ['Non-security tokens', 'MiCA through the EEA (ARTs and other cryptoassets).'],
          ['New in 2025–2026', 'MiCA fully applies from July 2026; the Listing Act is implemented through Prop. 104 LS (2025–2026).'],
        ],
      },
      fr: {
        name: 'France',
        rows: [
          ['Legal basis', 'Ordinance 2017-1674 (DEEP: registered securities on a blockchain); the DDADUE law (bearer securities in a DEEP under the DLT Pilot Regime); EU Prospectus Regulation 2017/1129 with the Listing Act; MiCA for non-security tokens.'],
          ['Raising without a prospectus', 'Up to €12M in 12 months (from 5 June 2026, was €8M), if the offer is not passported to other EU countries.'],
          ['Regulator', 'AMF; ACPR / Banque de France.'],
          ['Other exemptions', 'Qualified investors; fewer than 150 non-qualified persons per EU country; ticket or denomination from €100k; crowdfunding under ECSPR up to €5M.'],
          ['Token model', 'The token is the security: a DEEP entry equals a book entry, public blockchains are allowed. Trading and settlement go through the Pilot Regime.'],
          ['Licences and infrastructure', 'Placement through an investment firm and a custodian; trading through a DLT MTF or DLT TSS under the Pilot Regime (for example the LISE platform).'],
          ['Non-security tokens', 'MiCA: ARTs need an authorised issuer (a credit institution or an ART licence), reserves and a white paper; other cryptoassets need a white paper and a notification.'],
          ['New in 2025–2026', 'Listing Act: the €12M threshold from 5 June 2026; in some cases an Annex IX document replaces the prospectus.'],
        ],
      },
      eu: {
        name: 'European Union',
        paragraphs: [
          'MiCA came into full force in 2026. RWA tokens in the EU fall into two categories: those qualifying as transferable securities under MiFID II, subject to the usual prospectus and trading-venue requirements, and those outside that definition, regulated directly by MiCA.',
          'Germany: the Electronic Securities Act (eWpG, 2021) legalised DLT-based securities without a paper certificate; crypto-securities registrars need a BaFin licence. France: the PACTE law (2019) introduced the DASP regime: platforms register with the AMF, public offerings need a separate AMF visa.',
          'Luxembourg: the law of 15 March 2023 recognises DLT systems as a valid securities register; one of the best routes for tokenized funds with an EU passport. Liechtenstein (EEA): the TVTG “Token Act” uses a token-container model: a token can represent any right or asset and passports into 30 EEA states.',
        ],
      },
      de: { name: 'Germany', href: '/product/tokenization/germany' },
      es: { name: 'Spain', href: '/product/tokenization/spain' },
      ch: { name: 'Switzerland', href: '/product/tokenization/switzerland' },
      li: { name: 'Liechtenstein', href: '/product/tokenization/liechtenstein' },
      kz: {
        name: 'Kazakhstan',
        rows: [
          ['Legal basis', 'Two regimes: (1) the Digital Assets Law (as amended from 1 May 2026), where tokenized RWAs count as digital financial assets (DFAs); (2) the AIFC: the STO Framework (from 1 January 2024), AIFC Market Rules and the DAA rules.'],
          ['Raising without a prospectus', 'AIFC: a prospectus is required unless a MAR exemption applies (as amended from 1 January 2026). National DFA regime: no fixed threshold in public sources; check the DFA issuance rules (April 2026).'],
          ['Regulator', 'National Bank of Kazakhstan (DFAs); AFSA (AIFC).'],
          ['Other exemptions', 'AIFC: offers to professional and accredited clients, and limited retail offers within the MAR limits.'],
          ['Token model', 'National regime: DFAs are issued in tokenized form by DFA platform operators. AIFC: a security token is a digital representation of a security or a fund unit and follows the regime of the underlying instrument; the prospectus gets a token section.'],
          ['Licences and infrastructure', 'A DFA platform operator registers with the National Bank; the AIFC has AFSA licences and the FinTech Lab sandbox.'],
          ['Non-security tokens', 'Unbacked digital assets are not a means of payment; stablecoins are a separate DFA category.'],
          ['New in 2025–2026', 'DFA regime from 1 May 2026; presidential decree of 8 July 2026 on developing digital assets; a tokenization pilot of up to $60M (Alatau City) by the end of 2026; grain tokenization (Commodity Chain, AFSA licence, June 2026).'],
        ],
      },
      ae: {
        name: 'UAE',
        rows: [
          ['Legal basis', 'Several regimes: VARA in Dubai (Law 4/2022, VA Issuance Rulebook, ARVA); the CMA, formerly the SCA, with a federal regime for security and commodity tokens from June 2025; ADGM (FSRA); DIFC (DFSA); CBUAE for payment tokens.'],
          ['Raising without a prospectus', 'No fixed threshold. In Dubai ARVAs are Category 1: issuing any amount needs a VARA licence.'],
          ['Regulator', 'VARA, CMA, FSRA, DFSA or CBUAE, depending on how the token qualifies and where it is issued.'],
          ['Other exemptions', 'The free zones (ADGM, DIFC) have exemptions for professional clients and private placements under their own rules; confirmed per transaction.'],
          ['Token model', 'ARVA: a token backed by an RWA, with a redemption right. Needs a white paper, a mandatory legal opinion and a verified value of the underlying asset. If transferring the asset requires registration (real estate), it has to be done.'],
          ['Licences and infrastructure', 'Brokerage, exchange and custody of tokens need separate VARA VASP licences; Category 2 tokens are placed through licensed distributors.'],
          ['Non-security tokens', 'Using the word “stablecoin” in marketing without meeting VARA’s conditions is banned; dirham payment tokens only under CBUAE supervision.'],
          ['New in 2025–2026', 'VARA issuance guidance of 9 April 2026; the CMA replaced the SCA on 1 January 2026, VA Framework adopted in April 2026; Dubai real-estate tokenization pilot (AED 18.5M).'],
        ],
      },
      jp: {
        name: 'Japan',
        paragraphs: [
          'Japan keeps expanding its crypto regulation.',
          'In 2025 it launched a pilot tokenizing government securities on DLT, following successful projects in Germany, Singapore and Hong Kong.',
        ],
      },
      sg: {
        name: 'Singapore',
        rows: [
          ['Legal basis', 'Securities and Futures Act 2001 (SFA): a tokenized capital-markets product is a security or a fund unit; Financial Advisers Act; MAS guide on tokenizing capital-markets products (14 November 2025).'],
          ['Raising without a prospectus', 'Up to S$5M in 12 months (small offers, s.272A), with advertising limits.'],
          ['Regulator', 'MAS.'],
          ['Other exemptions', 'Private placement to up to 50 persons in 12 months; institutional investors only; accredited investors only (net assets from S$2M); ticket from S$200k.'],
          ['Token model', 'No dedicated token law: the prospectus is registered with MAS and discloses the DLT risks.'],
          ['Licences and infrastructure', 'Placement and platforms need a CMS licence; financial advice falls under the FAA; the DTSP regime covers Singapore companies serving clients abroad (from 30 June 2025).'],
          ['Non-security tokens', 'Tokens that are not capital-markets products fall under the PS Act (DPT) or DTSP. Asking MAS to assess a token needs a Singapore legal opinion.'],
          ['New in 2025–2026', 'The November 2025 guide replaced the Guide on Digital Token Offerings; Project Guardian.'],
        ],
      },
      vg: {
        name: 'British Virgin Islands',
        paragraphs: [
          'A classic offshore route: a holding SPV without a licence to distribute, a structural layer rather than the point of sale to investors.',
          'Tax: 0% on profit, capital gains and VAT. Usually combined with a regulated structure in another jurisdiction, for example Liechtenstein or the AIFC.',
        ],
      },
    },
  },
  market: {
    source: 'Source',
    lead: {
      place: 'Dubai',
      date: 'May 2025',
      title: 'First government-run platform for tokenized property title deeds',
      description: 'Dirham payments, entry from AED 2,000, real title deeds on record.',
      href: DUBAI_SOURCE,
    },
    items: [
      {
        place: 'USA',
        date: '2023–2025',
        title: 'Real money, early market',
        description:
          'Tokenized U.S. Treasuries grew from $104 million to roughly $5 billion in two years. Real estate on the same rails is still under 0.1% of the global market. Both facts shape how we size your case.',
        href: 'https://reports.weforum.org/docs/WEF_Asset_Tokenization_in_Financial_Markets_2025.pdf',
      },
      {
        place: 'EU',
        date: '2023–2025',
        title: 'The rules are now explicit',
        description:
          'SEC staff clarified that a tokenized security is still a security: the technology changes the format, not the law. In the EU, MiCA, the Markets in Crypto-Assets regulation, has been in force since 2024.',
        href: 'https://www.morganlewis.com/pubs/2026/02/sec-clarifies-federal-securities-law-treatment-of-tokenized-securities',
      },
    ],
  },
  depths: {
    title: 'Three levels of involvement',
    badge: 'Most popular option',
    labels: { provide: 'You provide', executes: 'Who executes', ends: 'Result' },
    action: { label: 'Book a call', href: call('depths') },
    items: [
      {
        title: 'Architect',
        subtitle: 'Full structure spec, rights model, partner brief',
        provide: 'Facts, decisions, your counsel',
        executes: 'You and your contractors',
        ends: 'A ready specification',
      },
      {
        title: 'General contractor',
        subtitle: 'Everything in Architect, plus coordinating the build',
        provide: 'Decisions at weekly meetings',
        executes: 'Vetted partners',
        ends: 'A system accepted by you',
      },
      {
        title: 'Your external team',
        subtitle: 'Turnkey delivery, through launch and the agreed period after',
        provide: 'The mandate and sign-offs',
        executes: 'We answer for every partner',
        ends: 'Launch and a planned handoff',
      },
    ],
  },
  steps: {
    title: 'From asset to instrument, step by step.',
    resultLabel: 'Result:',
    items: [
      {
        title: 'Free 45-minute call',
        text: 'You describe the asset and the goal. No deck, no preparation.',
        result: 'a fit or no-fit read, the likely path, and whether the Workshop is worth it.',
        action: { label: 'Book a call', href: call('steps') },
      },
      {
        title: 'Workshop',
        text: 'We collect the facts, run the session and send a written conclusion after internal review.',
        result: 'the math on your asset, structure options, a roadmap or a reasoned “not yet”.',
        action: { label: 'About Workshops', href: '/product/workshop' },
      },
      {
        title: 'Architecture',
        text: 'The full design: economics, rights, payout logic, partner brief.',
        result: 'a build-ready specification your counsel and partners work from.',
      },
      {
        title: 'Build coordination',
        text: 'Legal, technical and market partners work around your decisions.',
        result: 'a working system, accepted by you.',
      },
      {
        title: 'Launch and operate',
        text: 'Monitoring, reporting and holder communication until the agreed handoff.',
        result: 'a live instrument and a planned handoff to your team.',
      },
    ],
  },
  practice,
  blocks: {
    title: '8Blocks in 8 blocks',
    items: [
      { title: 'Since 2017', description: 'Token economies designed through every market cycle.' },
      { title: 'Economics first', description: 'A structure must pay off as a business before it exists as code.' },
      { title: 'Jurisdiction-specific', description: 'Every structure is prepared for your counsel’s review.' },
      { title: 'Stress-tested', description: 'Models are stress-tested before anything launches.' },
      { title: 'Built into the business', description: 'Instruments that work inside your business, not beside it.' },
      { title: 'Design and build', description: 'From a model on paper to a working instrument.' },
      { title: 'One point of contact', description: 'We coordinate every partner; you work with one team.' },
      { title: 'Two worlds, one team', description: 'We translate between your business and the blockchain rails.' },
    ],
  },
  check: {
    title: 'Not sure which structure fits your asset or goal?',
    chips: ['Real estate', 'Commodities and gold', 'Funds and securities', 'Stablecoin design', 'Your case'],
    action: { label: 'Take the 3-minute readiness check', href: CHECK },
  },
  faq: {
    title: 'The questions owners ask us first.',
    items: [
      {
        question: 'What is tokenization, in plain terms?',
        answer:
          'Tokenization puts ownership, a financial claim or another economic right on digital infrastructure. Think of a share in a building, a pool of invoices or a revenue stream. We design the legal and financial structure first and use blockchain to implement it. The first question we answer is which form fits your case, if any.',
      },
      {
        question: 'Is tokenization legal?',
        answer:
          'The rules are clearer today than ever, but legal feasibility still depends on your case. Specialized counsel and regulated partners in your jurisdiction make that call. We hand them a structure built to pass their review.',
      },
      {
        question: 'Do I keep control of my asset?',
        answer:
          'Yes. You keep operations, management and the decision to sell. Holders get the economic rights your structure defines, such as a share of income or repayment. They are set out in enforceable documents that your counsel reviews.',
      },
      {
        question: 'Will this cause problems with my bank or existing investors?',
        answer:
          'Before any design work, we review your loans, covenants and shareholder agreements. If a structure would breach a covenant or affect current investors, the Workshop shows it early, and we change the design or recommend waiting.',
      },
      {
        question: 'Who holds the licences and legal responsibility?',
        answer:
          'Licensed partners issue and place the instrument, and your counsel approves the legal structure in your jurisdiction. 8Blocks designs the economics and rights and coordinates every partner, so you work with one team.',
      },
      {
        question: 'Who buys the fractions?',
        answer:
          'Typically qualified investors, family offices and investors outside your home market, plus retail buyers where local rules allow it. Your jurisdiction and structure define who can buy. We confirm real buyers and the minimum ticket before any build starts.',
      },
      {
        question: 'What does it cost to work with you?',
        answer:
          'The first 45-minute call is free. The Workshop has a fixed fee, credited in full toward further work. We scope and price architecture and build around your asset after the Workshop.',
      },
    ],
    footer: { text: 'Have other questions?', link: 'Contact us', href: '/contact' },
  },
}
