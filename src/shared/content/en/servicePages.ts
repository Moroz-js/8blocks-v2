import type { CalcTabKind } from '@/widgets/ServicePages/blocks/MiniApp'

// Service pages on design system v2 — updated per Google Doc & 8blocks-pages mockups (Dec 2026).

const common = {
  bookCall: { label: 'Book a call', href: '/contact' },
  stepsLabels: { prev: 'Previous steps', next: 'Next steps' },
  howWeWork: 'How we work',
  faq: {
    title: 'The questions owners ask us first.',
    footer: { text: 'Have other questions not mentioned?', link: 'Contact us', href: '/contact' },
  },
}

const tokenomics = {
  meta: {
    title: 'Tokenomics Design',
    description:
      'We build a token model that links your business logic, users and tech into one working economy.',
    ogTitle: 'Tokenomics Design | 8Blocks',
    ogDescription:
      'We build a token model that links your business logic, users and tech into one working economy.',
    twitterTitle: 'Tokenomics Design | 8Blocks',
    twitterDescription: 'Token economy model: utility, flows, emission, allocation, and vesting.',
  },
  hero: {
    title: 'Tokenomics design',
    description:
      'We build a token model that links your business logic, users and tech into one working economy.',
  },
  pains: {
    title: 'Why most tokens fail',
    items: [
      { title: 'The token is disconnected from the product', description: 'It creates no real value inside the ecosystem' },
      { title: 'Demand has no mechanism behind it', description: 'People buy the product, then sell the token' },
      { title: 'Fast distribution kills the token', description: 'Investors won’t wait forever' },
      { title: 'Giving out the token isn’t enough', description: 'It’s not clear why anyone should buy it' },
    ],
  },
  approach: {
    title: 'How we design the model',
    description: 'Your product, users and tech set the rules. The token follows them.',
    items: [
      {
        title: 'We go deep into the product',
        description: 'Business logic, user roles and usage scenarios come first.',
      },
      {
        title: 'We design flows across the ecosystem',
        description: 'We map how the token moves between products, users, pools and treasury.',
      },
      {
        title: 'We connect it to your tech and finance',
        description: 'On-chain and off-chain logic, liquidity and internal rules.',
      },
      {
        title: 'We build for change',
        description: 'The model adapts when you add mechanics or products.',
      },
    ],
  },
  parts: {
    title: 'What goes into your tokenomics',
    description:
      'This is not just a document. It is a working economic model built to support token sales, fundraising, strategic partnerships, and the long-term growth of the project',
    workLabel: 'How the token works',
    workItems: [
      { title: 'Utility', description: 'Why users hold and spend the token inside the product.' },
      { title: 'Closed loop', description: 'How tokens move, accumulate and return to circulation.' },
      { title: 'Staking and buybacks', description: 'Demand and deflationary mechanics that back the price.' },
      { title: 'Treasury and reserves', description: 'Protections against manipulation and heavy sell-offs.' },
    ],
    distLabel: 'How the token is distributed',
    distItems: [
      { title: 'Supply and issuance', description: 'Total supply, cap and how new tokens enter the system.' },
      { title: 'Allocation', description: 'How supply splits across sales, team, rewards and ecosystem.' },
      { title: 'Vesting and lockups', description: 'Cliffs and unlock schedules for every pool.' },
      { title: 'Sale rounds', description: 'Round count, format, timing and target check sizes.' },
    ],
    footnote: 'Delivered as a 3–16 page model with charts ready for your white paper.',
  },
  steps: [
    { title: 'We dive into the project', description: 'Materials, goals and product logic.' },
    { title: 'We benchmark the market', description: 'Competing token models and what works.' },
    { title: 'We run working sessions with your team', description: 'Product nuances and roles.' },
    { title: 'We design utility, flows and sale rounds', description: 'Mechanics, pools, vesting and round structure.' },
    { title: 'We finalize and walk you through the model', description: 'Final document, charts and reasoning.' },
  ],
  calculator: {
    title: 'Build a base model or test yours',
    description: 'Run your allocation and vesting through our free Tokenomics Calculator and see what to fix first.',
    tabsLabel: 'Tokenomics Calculator features',
    shotAlt: 'Tokenomics Calculator',
    tabs: [
      { kind: 'alloc' as CalcTabKind, label: 'Allocation', text: 'Split supply across up to 8 buckets.' },
      { kind: 'vest' as CalcTabKind, label: 'Vesting', text: 'Set TGE unlock, cliff and vesting. See unlock spikes.' },
      { kind: 'score' as CalcTabKind, label: 'Structure Score', text: 'One A–D grade, five checks, fixes ranked by impact.' },
      { kind: 'pdf' as CalcTabKind, label: 'PDF export', text: 'Charts and grades, ready to share.' },
    ],
    cta: { label: 'Check my token design', href: '/product/calculator' },
  },
  cta: {
    title: 'Let’s design a token that holds up after launch',
    description: 'Tell us about your product. We’ll show where to start.',
  },
  faq: [
    {
      question: 'Can we come to you with an existing tokenomics draft?',
      answer:
        'Yes. If you already have calculations, a white paper, a product deck, or a draft model, we don’t start from scratch for no reason. We first look at what can be used, what needs refinement, and what makes more sense to rebuild so the final model works as one coherent system.',
    },
    {
      question: 'When do we need an audit instead of tokenomics development?',
      answer:
        'If you already have a model and the goal is to test it for mistakes, risks, and weak spots, then you need an audit. If the model is still taking shape, doesn’t answer the core questions, or needs a deeper rebuild, then it makes more sense to go into full tokenomics development.',
    },
    {
      question: 'What do you need from us at the start?',
      answer:
        'Anything you already have on the project: a white paper, product deck, roadmap, token or NFT description, round data, team allocation structure, and any other working materials. Even if some of it isn’t finalized yet, that’s usually enough to get started.',
    },
    {
      question: 'Do you only work with utility tokens, or with NFTs as well?',
      answer:
        'Not just utility tokens. We also work with NFT models and more complex hybrid structures, as long as the asset is built into the product’s economics and plays a real role in how the ecosystem works.',
    },
    {
      question: 'Does the engagement include token sale logic?',
      answer:
        'Yes. We work through the number of rounds, their structure, timing, and target check size so the model isn’t built in isolation from the sale logic or the project’s path to market.',
    },
    {
      question: 'Is modeling included in the scope of work?',
      answer:
        'No. Modeling is a separate service. It can be done in two formats: software-based Monte Carlo modeling in Python, or visual modeling in Machinations.',
    },
    {
      question: 'What isn’t included in tokenomics development?',
      answer:
        'This format doesn’t include legal work, smart contract development, marketing production, or technical implementation by outside contractors. But if needed, we can bring in additional sessions with lawyers, market makers, and other specialized experts to go deeper on specific parts of the model.',
    },
    {
      question: 'How long does the work usually take?',
      answer:
        'Tokenomics development usually takes between 3 and 7 weeks. The exact timing depends on the amount of material available, the complexity of the model, how quickly the team communicates, and how deep the work needs to go.',
    },
    {
      question: 'Can the process be accelerated if timing is critical?',
      answer:
        'Yes, in some cases that can be discussed. The pace depends on how quickly the team provides input, signs off on decisions, and moves through each stage with us.',
    },
    {
      question: 'Can the tokenomics be updated later if the product changes?',
      answer:
        'Yes. If new mechanics, use cases, or additional products appear, the model can be adapted and expanded over time. That matters especially for projects where the economics need to evolve alongside the product.',
    },
    {
      question: 'What exactly will we get at the end?',
      answer:
        'You won’t just get a token description. You’ll get a full economic model built to support the token sale, fundraising, strategic partnerships, and the long-term growth of the ecosystem. It includes the core parameters around supply, issuance, allocation, vesting, treasury, protective mechanisms, and visuals for the white paper.',
    },
  ],
}

const audit = {
  meta: {
    title: 'Tokenomics Audit',
    description:
      'We review your token model, find the weak spots and tell you what to fix first.',
    ogTitle: 'Tokenomics Audit | 8Blocks',
    ogDescription: 'We review your token model, find the weak spots and tell you what to fix first.',
    twitterTitle: 'Tokenomics Audit | 8Blocks',
    twitterDescription: 'We review your token model, find the weak spots and tell you what to fix first.',
  },
  hero: {
    title: 'Tokenomics audit',
    description: 'We review your token model, find the weak spots and tell you what to fix first.',
  },
  pains: {
    title: 'A finished token model\ncan still fall apart',
    items: [
      {
        title: 'The model already has structural cracks',
        description: 'They may not be obvious at first, but sooner or later they start pulling the project in the wrong direction',
      },
      {
        title: 'Growth exposes the weak points',
        description: 'What looks fine in a static model often stops working once the product and ecosystem begin to scale',
      },
      { title: 'The logic doesn’t hold up in investor conversations', description: 'If the model is hard to explain, confidence drops fast' },
      { title: 'The problems surface too late', description: 'Usually at the point when they’re already slowing the project down' },
    ],
  },
  when: {
    title: 'When an audit stops being optional',
    description:
      'Most teams come in for an audit when the model is already built, but no one feels fully comfortable relying on it before a TGE, investor conversations, or the market itself',
    items: [
      'If the tokenomics is already built, but confidence still isn’t there',
      'If the model exists, but you still wouldn’t want to stand behind it in front of investors',
      'If the product has changed, but the tokenomics is still stuck in an older version of the project',
      'If the team feels something is off in the model, but can’t clearly point to where',
      'If you’d rather fix weak spots before the token sale than discover them after launch',
      'If you want to know in advance what’s most likely to break first',
      'If the tokenomics looks perfect on paper, but you still want an outside expert view before moving forward',
    ],
  },
  review: {
    title: 'What we review in the model',
    description: 'We check the model against your product, your numbers and the market.',
    items: [
      {
        title: 'The current token structure',
        description: 'We review supply, utility, vesting, pool allocation, and the economic relationships built into the model.',
      },
      {
        title: 'Calculations, forecasts, and scenarios',
        description: 'We revisit the formulas, assumptions, and key scenarios to spot mistakes and weak points.',
      },
      {
        title: 'How the model fits the project’s goals',
        description: 'We look at how well the tokenomics supports the product logic, the core metrics, and the business priorities right now.',
      },
      {
        title: 'The market and competing models',
        description: 'We compare the model against strong market benchmarks to see where it gives the project an edge and where it falls short.',
      },
      {
        title: 'Critical business processes',
        description: 'We work through the details with the CEO, CTO, CFO, and other process owners to uncover risks that don’t show up in the documents alone.',
      },
    ],
  },
  outcomeCta: {
    title: 'What you get',
    description: 'A report with findings, weak spots ranked by priority and a clear order of fixes.',
  },
  calculator: {
    title: 'Check your tokenomics in 5 minutes',
    description: 'Run your allocation and vesting through our free Tokenomics Calculator and see where your model breaks.',
    tabsLabel: 'Tokenomics Calculator checks',
    shotAlt: 'Tokenomics Calculator',
    tabs: [
      { kind: 'score' as CalcTabKind, label: 'Structure Score', text: 'One A–D grade from five checks.' },
      { kind: 'alloc' as CalcTabKind, label: 'Risk signals', text: 'Flags unlock spikes and supply overhang.' },
      { kind: 'vest' as CalcTabKind, label: 'Vesting chart', text: 'See every unlock across the full horizon.' },
      { kind: 'pdf' as CalcTabKind, label: 'Fixes', text: 'Ranked by impact, ready to act on.' },
    ],
    cta: { label: 'Check my token design', href: '/product/calculator' },
  },
  cta: {
    title: 'Before launch, it’s better to hear\nthe hard truth from experts',
    description: 'Than to hear it later from investors and the market',
  },
  faq: [
    {
      question: 'We already have tokenomics. Why do we need an audit?',
      answer:
        'Because a finished tokenomics model can still fail in real conditions. An audit helps you verify whether the logic is strong enough before the token sale, investor conversations, and market pressure expose weak spots.',
    },
    {
      question: 'Can you audit a model that was not built by your team?',
      answer:
        'Yes. We often audit models built by in-house teams or other advisors. The goal isn’t to rewrite everything by default, but to identify what works, what doesn’t, and what should be fixed first.',
    },
    {
      question: 'Can we run the audit right before TGE or token sale?',
      answer:
        'Yes. That is one of the most common moments to do it. The audit helps reduce avoidable mistakes before launch, when the cost of being wrong is already high.',
    },
    {
      question: 'Do you assess whether the model is clear to investors?',
      answer:
        'Absolutely. If the logic is hard to explain, trust drops quickly. We check not only the internal math, but also how clearly the model can be defended externally.',
    },
    {
      question: 'Will the audit show if tokenomics no longer matches the product?',
      answer:
        'Yes. This is a frequent case. We identify where the current model is out of sync with product changes and where that mismatch creates risk.',
    },
    {
      question: 'What do you need from us at the start?',
      answer:
        'Any existing materials: white paper, product deck, current token model, spreadsheets, issuance and allocation schemes, plus context on product and business logic.',
    },
    {
      question: 'What do we receive at the end?',
      answer:
        'You receive a structured audit outcome with clear findings, priority weak spots, and practical recommendations on what to improve and in what order.',
    },
    {
      question: 'How long does the audit usually take?',
      answer: 'Typically 1 to 2 weeks, depending on model complexity, amount of source material, and response speed from the team.',
    },
    {
      question: 'Can the process be accelerated if timing is critical?',
      answer: 'Yes, in many cases. Fast material sharing and quick alignment sessions usually shorten the timeline.',
    },
    {
      question: 'What isn’t included in the audit scope?',
      answer:
        'The audit does not include legal services, full tokenomics redevelopment from scratch, smart contract implementation, marketing production, or standalone modeling.',
    },
    {
      question: 'If the audit shows a major rebuild is needed, is that normal?',
      answer:
        'Yes. That is often the most valuable outcome. It is better to discover structural issues before launch than after the market does it for you.',
    },
  ],
}

const consulting = {
  meta: {
    title: 'Strategic Consulting',
    description:
      'Launch your token from idea to listing with one team. Tokenomics, docs and partners ready by listing day.',
    ogTitle: 'Strategic Consulting | 8Blocks',
    ogDescription:
      'Launch your token from idea to listing with one team. Tokenomics, docs and partners ready by listing day.',
    twitterTitle: 'Strategic Consulting | 8Blocks',
    twitterDescription: 'Launch your token from idea to listing with one team.',
  },
  hero: {
    title: 'Launch your token from idea to listing with one team',
    description:
      'We run your roadmap, brief contractors and join the negotiations. Tokenomics, docs and partners are ready by listing day.',
  },
  pains: {
    title: 'Where token launches stall',
    description: 'Four gaps we close before your TGE.',
    items: [
      { title: 'No clear token strategy', description: 'The token has no clear job in the product.' },
      { title: 'The story doesn’t land with investors', description: 'Funds can’t follow the model in a pitch.' },
      { title: 'The right partners aren’t in place', description: 'Market maker and exchange get picked too late.' },
      { title: 'TGE prep is all over the place', description: 'Five contractors, no shared plan.' },
    ],
  },
  strategy: {
    title: 'We turn token launch\ninto one unified strategy',
    description:
      'We connect the business model, tokenomics, investment logic, partner ecosystem, and TGE preparation into one working path',
    stages: ['Business model', 'Tokenomics', 'Investor narrative', 'Partner ecosystem', 'One TGE plan', 'Launch'],
  },
  deliver: {
    title: 'What you’ll have by listing day',
    items: [
      { label: 'Tokenomics', text: 'Utility, allocation, cliffs, vesting and issuance.' },
      { label: 'White Paper', text: 'Product logic, token model and roadmap.' },
      { label: 'Pitch Deck', text: 'Investor presentation and financial numbers.' },
      { label: 'Partners', text: 'Market maker, smart contracts, marketing and legal briefs.' },
      { label: 'Listing plan', text: 'TGE timeline, exchange intros and launch support.' },
      { label: 'Advisory', text: 'Up to 10 calls a month with our team, 90 minutes each.' },
    ],
  },
  steps: [
    {
      title: 'We get deep into the project',
      description: 'Looking at the business model, team, goals, and broader potential helps us understand what the project is really building toward.',
    },
    { title: 'We shape the strategy', description: 'From there, we define the key growth paths and build the economic architecture around them.' },
    {
      title: 'We work through the partner ecosystem',
      description: 'That includes identifying, evaluating, and aligning with the key partners the project needs.',
    },
    { title: 'We create the full set of materials', description: 'This covers the tokenomics, white paper, pitch deck, and supporting investor materials.' },
    {
      title: 'We stay involved through execution',
      description: 'Support continues across every stage of implementation, including work with partners and exchanges.',
    },
    { title: 'We stay close to the team', description: 'Up to 10 calls per month, 90 minutes each.' },
  ],
  useCases: {
    title: 'Where strategic consulting matters most',
    tabsLabel: 'Industries',
    items: [
      {
        label: 'Invest',
        cards: [
          {
            title: 'The tokenomics starts to conflict with the business model',
            description:
              'As the token price rises, using it can become less attractive and create a mismatch between the value of the product and the cost to the user.',
          },
          {
            title: 'The token doesn’t strengthen the core product',
            description: 'If its role comes down to yield or fee payments alone, the model becomes fragile very quickly.',
          },
          {
            title: 'The user gets too little real utility',
            description: 'A token should unlock something extra inside the product, not just duplicate what is already available without it.',
          },
          {
            title: 'The token economy starts working against growth',
            description: 'The model has to help the business scale, not create constraints that slow it down.',
          },
        ],
      },
      {
        label: 'DeFi',
        cards: [
          {
            title: 'The blockchain choice works against the product',
            description: 'A bad choice here affects gas costs, scalability, security, and the size of the user base you can realistically reach.',
          },
          {
            title: 'The token doesn’t strengthen the financial model',
            description: 'In DeFi, adding a token on top isn’t enough. It needs to reinforce the product and support real demand.',
          },
          {
            title: 'The user journey is underdesigned',
            description: 'You need a clear view of who the user is, what problem they’re solving, and why they’d choose your product over anything else.',
          },
          {
            title: 'The market can’t clearly see the model’s value',
            description:
              'Even a strong product gets harder to trust if its financial logic and token utility don’t come together in a system people can clearly understand.',
          },
        ],
      },
      {
        label: 'GameFi',
        cards: [
          {
            title: 'The economy breaks when earning and spending fall out of balance',
            description: 'If the model is built around earning and selling the token instead of using it, the system quickly becomes unstable.',
          },
          {
            title: 'Players get more value from selling than using',
            description: 'When selling the token feels more rewarding than using it inside the game, the in-game economy starts working against the project.',
          },
          {
            title: 'The token doesn’t support the gameplay loop',
            description: 'The economy should reinforce progression, engagement, and retention, not turn the product into a short-term farm.',
          },
          {
            title: 'The mechanics don’t scale with the audience',
            description: 'Even a working model can break under growth if the balance between issuance, utility, and burning isn’t thought through.',
          },
        ],
      },
    ],
  },
  faq: [
    {
      question: 'Who is strategic consulting for?',
      answer:
        'Strategic consulting is for teams that need more than just tokenomics. It’s for projects that want to build the full launch logic, from the project’s economics and investor-ready materials to the partner ecosystem and TGE preparation. In most cases, it’s the right fit for teams going to market for the first time or getting ready for the next stage of growth.',
    },
    {
      question: 'At what project stage should we engage you?',
      answer:
        'The earlier, the better. The ideal moment is when the team already has an idea, product logic, or some early materials, but the key decisions around the token, investor packaging, and go-to-market strategy still haven’t been locked in. That said, we can also step in later if the project is already actively preparing for launch.',
    },
    {
      question: 'Can we engage if we already have tokenomics or a white paper?',
      answer:
        'Absolutely. If you already have some of the materials in place, we don’t duplicate work just for the sake of it. We look at what can be kept, what needs refining, and what makes more sense to rebuild. From there, we pull everything into one strategy and close the gaps between the documents, the economics, and the launch plan.',
    },
    {
      question: 'What should we prepare before kickoff?',
      answer:
        'At the start, we’ll want to see everything the project already has: presentations, draft white papers, a product overview, roadmap, the current token model, and any available information on rounds, team structure, and project goals. Even if the materials are still incomplete, that’s usually enough to get started and see where deeper working sessions with the team will be needed.',
    },
    {
      question: 'Who from our side should be involved?',
      answer:
        'Usually, it’s the founders and the key team members who shape the product, strategy, and project economics. Depending on how the project is structured, that might include the CEO, COO, CFO, product lead, marketing team, and technical team. What matters most is that decisions can be discussed quickly with the people who influence the launch.',
    },
    {
      question: 'Do you only consult, or also support implementation?',
      answer:
        'We go well beyond recommendations. As part of strategic consulting, we work through the model, prepare the key materials, help shape the partner ecosystem, and stay involved as the project moves into execution. It’s not a one-call format. It’s an active working process where we’re built into the team’s real tasks.',
    },
    {
      question: 'Do you help with partner selection?',
      answer:
        'Yes. We help define which partners the project needs at the launch prep stage, and we stay involved throughout the selection process across key areas such as market making, marketing, smart contracts, and other functions that matter for taking the token to market. We don’t just pass along contacts or make introductions. We stay in the process, join the calls, help shape the brief for each contractor, and make sure the whole thing moves toward a clearer, more manageable outcome.',
    },
    {
      question: 'How long does the work take, and can it be accelerated?',
      answer:
        'Strategic consulting usually takes from 3 months. The exact timing depends on the stage of the project, the quality of the source materials, how quickly the team communicates internally, and how long coordination takes with outside partners. If needed, the process can be accelerated. The engagement is broken into key workstreams that are defined in the contract, and we can move faster through each of them. In that case, payment is tied to completed work blocks rather than billed monthly.',
    },
    {
      question: 'What is not included in strategic consulting?',
      answer:
        'Strategic consulting doesn’t include legal work, smart contract development, marketing production, technical execution by outside contractors, or recommendations on how to expand or redesign the product line. That said, we can help identify which specialists the project needs and make sure their work fits into the broader launch strategy.',
    },
    {
      question: 'What is the final outcome?',
      answer:
        'By the end, you won’t just have a stack of documents. You’ll have a complete launch preparation system: tokenomics, a white paper, a pitch deck, a partner strategy, and a go-to-market plan. That gives the team a much stronger foundation for investor conversations, TGE preparation, and the operational steps that come next.',
    },
    {
      question: 'Is modeling included?',
      answer: 'No. Modeling is a separate service available as Monte Carlo simulation in Python or visual simulation in Machinations.',
    },
  ],
  finalCta: {
    title: 'Scope your launch in one call',
  },
}

const workshop = {
  meta: {
    title: 'Tokenomics Workshop',
    description:
      'A 3-hour session with your team on a scenario built for your product. Leave with token concepts and a written conclusion.',
    ogTitle: 'Tokenomics Workshop — 8Blocks',
    ogDescription:
      'Find out who needs your token and why. Interactive 3-hour workshop with an individual scenario for your team.',
    twitterTitle: 'Tokenomics Workshop — 8Blocks',
    twitterDescription: '85% of tokens trade below their TGE price. Find out why — and fix it before launch.',
  },
  hero: {
    title: 'Who needs your token?\nAnd why should anyone buy it?',
    description:
      'A 3-hour session with your team on a scenario built for your product. You leave with token concepts and a written conclusion.',
    stat: {
      source: 'Memento Research',
      sourceHref: 'https://mementoresearch.com/state-of-2025-token-launches-year-in-review',
      sourceTitle: 'Memento Research, State of 2025 Token Launches',
      text: '85% of tokens trade below their TGE price',
    },
    book: { label: 'Book a workshop', href: '/contact' },
    failure: { label: 'See what failure looks like', href: '#ws-pain' },
  },
  people: {
    title: 'Two common assumptions before TGE',
    description: 'Each one sounds reasonable. Both end in a dump after TGE.',
    items: [
      {
        label: 'CEO / Co-founder',
        title: '“We’ll launch the token and investors will come.”',
        description:
          'The round is closed and the listing is agreed. Nobody has answered why anyone would hold the token past week two. Within a month of TGE, the dump starts. Investors lose confidence and the team blames the market.',
      },
      {
        label: 'CPO / Product Lead',
        title: '“We’ll integrate the token into the product later.”',
        description:
          'The architecture is ready, users are there. Then it turns out the token doesn’t fit into the product logic without rewriting half the mechanics. Two months of refactoring, a delayed TGE, and competitors move ahead.',
      },
    ],
  },
  trajectory: {
    title: 'Typical trajectory\nwithout tokenomics work',
    items: [
      { title: 'TGE + Listing', description: 'Hype, volume, price rise. The team thinks: “everything is working.”' },
      { title: 'Week 2–3', description: 'No real demand-side. Early investors take profits. Price starts to fall.' },
      { title: 'Month 2', description: 'Team is “working on utility.” Community is waiting. Price at −70% from ATH.' },
      { title: 'Month 4+', description: 'Retokenomics. A new round of consultants, lost time, and reputational damage.' },
    ],
  },
  what: {
    title: 'What is a tokenomics workshop',
    description:
      'A structured session with your project team: in 3 hours you surface the key assumptions in your token design and shape 2–3 working concepts to build on.',
    items: [
      {
        title: 'Where we focus',
        description:
          'Not the full model, just the strategic foundation: why the token matters, who creates demand, and how it fits your product.',
      },
      {
        title: 'Who it is for',
        description:
          'Teams planning a TGE in the next 3–6 months, and projects that have already seen a post-launch token drawdown and need a path to redesign the model.',
      },
      {
        title: 'Why it matters',
        description: 'Fixing tokenomics after TGE costs months and community trust.',
      },
    ],
  },
  audience: {
    eyebrow: 'Who is this for?',
    title: 'Teams before a token launch —\nor facing retokenomics',
    facts: ['3 hours · brainstorm format', '1–3 days from first call to workshop', 'Individual scenario tailored to your product'],
  },
  results: {
    title: 'Three concrete results',
    description: 'Everything you need to move to full tokenomics design — or to make an informed decision not to.',
    items: [
      { title: 'Session recording', description: 'Rewatch and share with your team and investors at any time.' },
      { title: 'Written conclusion', description: 'What works for your model, what doesn’t, and exactly why.' },
      { title: 'Tokenomics concepts', description: 'Described concepts ready to serve as the foundation for full design.' },
    ],
  },
  credit: {
    title: 'Your workshop fee counts toward full design',
    description:
      'Continue with full tokenomics design at 8Blocks, and the workshop fee is deducted from the project cost.',
    action: { label: 'Learn about full tokenomics design', href: '/services/tokenomics' },
  },
  steps: {
    title: 'Three steps to ready concepts',
    items: [
      {
        title: 'First call · 30 min, free',
        description:
          'You tell us about the product, the team, and your plans. We decide if the workshop is right for you — and if so, we schedule a date and send the invoice.',
      },
      {
        title: 'Scenario prep · 1–2 days',
        description: 'We study your product, market, and competitors. We build a custom scenario for your case — no templates.',
      },
      {
        title: 'Workshop · 3 hours',
        description:
          'Your team + our experts. We work through the scenario, surface assumptions, and form concepts. Written conclusion within 3 days.',
      },
    ],
  },
  questions: {
    title: '15 questions that change everything',
    description: 'The real scenario is built for you — but these questions run through every case.',
    labels: { prev: 'Previous questions', next: 'Next questions' },
    items: [
      'What is your product?',
      'Who is your user?',
      'Who else interacts with the product?',
      'Why does your project need a token?',
      'How does the token interact with the product?',
      'Will the token trade on an exchange?',
      'How will the token reach customers?',
      'How can customers use the token?',
      'What do customers get from using it?',
      'Who will create the most demand?',
      'What if customers don’t come?',
      'What if people only sell the token?',
      'What happens when strong competitors appear?',
      'What if customers don’t use the token?',
      'Why should anyone buy your token?',
    ],
  },
  proof: {
    quote: '“Their suggestions were practical and actionable, not just theoretical observations.”',
    author: 'Vera Yurkova',
    role: 'Apr 28, 2026. Brand & Communications Lead, EarnPark',
    slots: {
      title: 'Maximum 6 workshops per month.',
      description: 'Each one requires a custom scenario, and that takes real time.',
    },
    stats: [
      { value: '$180M+', label: 'raised by clients before TGE' },
      { value: '9 years', label: 'building token economies' },
      { value: '30+', label: 'partners across exchanges, market making, security, and media' },
    ],
    offices: 'Offices in Zug, Dubai, and Berlin. Clients across Europe, the US, and MENA.',
  },
  partnersLabel: 'Partners',
  faq: [
    {
      question: 'What is a tokenomics workshop and how is it different from consulting?',
      answer:
        'A workshop is a 3-hour structured session focused on strategic foundations: who needs your token and why. Unlike full consulting — which takes from 3 months — the workshop surfaces core assumptions and delivers ready concepts. It is ideal when you need direction quickly rather than a finished document.',
    },
    {
      question: 'How long does the process take from first contact to results?',
      answer:
        'Typically 3–5 days: one day to confirm fit on a free call, 1–2 days for us to prepare your custom scenario, and 3 hours for the workshop. You receive the recording, written conclusion, and concept descriptions within 3 days after the session.',
    },
    {
      question: 'Who should attend from our team?',
      answer:
        'The workshop is designed for the full founding or core team: CEO, CPO, CTO, and anyone responsible for product economics or community. The more context participants bring, the more concrete the resulting concepts.',
    },
    {
      question: 'Is the workshop suitable if we already launched our token?',
      answer:
        'Yes. Retokenomics is one of the main use cases. If your token is trading significantly below TGE price or community demand is stalling, the workshop identifies the structural gaps and gives you viable paths forward — without months of additional consulting.',
    },
  ],
  bookCta: { title: 'Book a workshop', action: { label: 'Book a workshop', href: '/contact' } },
}

const simulation = {
  meta: {
    title: 'Tokenomics Simulation',
    description:
      'Simulate and stress-test your tokenomics with Monte Carlo, discrete-event modeling, cadCAD and Machinations.',
    ogTitle: 'Tokenomics Simulation | 8Blocks',
    ogDescription:
      'See how likely the bad outcomes are for your unlocks, demand and sell pressure across thousands of simulated runs.',
    twitterTitle: 'Tokenomics Simulation | 8Blocks',
    twitterDescription: 'Simulate and stress-test your tokenomics across thousands of scenarios.',
  },
  hero: {
    title: 'Simulate and stress-test your tokenomics',
    description: 'See how likely the bad outcomes are for your unlocks, demand and sell pressure.',
    artLabel: 'Stress test in pink binary digits: unlocks and market events move along a timeline and hit the token supply',
    cta: { label: 'Book a free call', href: '/contact' },
  },
  methods: {
    title: 'Pick the method\nthat fits your question',
    machLabels: {
      emission: 'Emission',
      treasury: 'Treasury',
      users: 'Users',
      staking: 'Staking',
      market: 'Market',
      rate: 'Emission rate',
    },
    items: [
      {
        title: 'Monte Carlo',
        question: 'What are the odds the treasury runs dry or supply overshoots the plan?',
        description: 'Hundreds of events stress-tested at once. Answers how likely each outcome is.',
        chartLabel: 'Animated Monte Carlo band showing P5 to P95 token outcomes over 36 months',
      },
      {
        title: 'Discrete-event',
        question: 'What happens if the cliff unlock and a market dip land in the same week?',
        description:
          'Unlocks, emission, buybacks and sales as a timed chain of events. Answers what happens when they hit in sequence.',
        chartLabel: 'Animated chart: a timeline of unlocks, emission and buybacks steps up token supply',
      },
      {
        title: 'cadCAD',
        question: 'How do staking rewards change circulating supply over 36 months?',
        description:
          'Open-source Python framework. Your token economy updates step by step for 12–48 months. With Monte Carlo, one run becomes thousands of paths.',
        chartLabel: 'Animated cadCAD step runs over 48 months',
      },
      {
        title: 'Machinations',
        question: 'Where do tokens pile up in your economy, and where do they leak out?',
        description: 'A visual model of token flows your team can read and adjust without code.',
        chartLabel: 'Animated diagram: tokens flow from emission to treasury, users, staking and market sells',
      },
    ],
    calculatorNote: {
      prefix: 'Need a quick score? Try our free',
      link: 'Tokenomics Calculator',
      href: '/product/calculator',
      suffix: '.',
    },
  },
  stress: {
    title: 'What we put under stress',
    items: [
      {
        label: 'Supply side',
        text: 'How many tokens reach the market, when, and who sells them.',
        points: ['Unlocks and vesting', 'Sell pressure by holder group', 'Treasury spend', 'Buyback volume'],
      },
      {
        label: 'Demand side',
        text: 'Who buys, holds and stakes, and in what kind of market.',
        points: ['Demand and user growth', 'Market regime', 'Staking participation', 'Your own risk'],
      },
    ],
  },
  deliverables: {
    title: 'What you get from the simulation',
    labels: { prev: 'Previous deliverable', next: 'Next deliverable' },
    items: [
      { title: 'Model and code', description: 'Code to run the model on your own computer.' },
      { title: '30 days of access', description: 'Remote access to the model to test your own scenarios.' },
      { title: 'Results as tables', description: 'Every run exported, ready for your team and investors.' },
      { title: 'Findings call', description: 'We walk you through the weak spots and what to change.' },
    ],
    note: {
      prefix: 'No model yet? Start with',
      link: 'tokenomics design',
      href: '/services/tokenomics',
      suffix: '.',
    },
  },
  howItWorks: {
    title: 'How it works',
    steps: [
      { title: 'Intake', description: 'You share your model or spreadsheet.' },
      { title: 'Assumptions', description: 'We agree ranges with your team.' },
      { title: 'Runs', description: 'We simulate thousands of scenarios per method.' },
      { title: 'Review', description: 'We walk you through results on a call.' },
      { title: 'Handover', description: 'You get the code, tables and access.' },
    ],
  },
  trust: {
    title: 'Tell us about your token',
    description: 'We’ll suggest the method that fits.',
    stats: [
      { value: '$180M+', label: 'raised by clients before TGE' },
      { value: '9 years', label: 'building token economies' },
      { value: '100+', label: 'exchange, market-making and security partners' },
    ],
  },
  faq: [
    {
      question: 'What is a Monte Carlo simulation in tokenomics?',
      answer:
        'It runs your token model thousands of times with randomized inputs, such as demand, unlock selling and market regime. You get a range of outcomes with their probabilities.',
    },
    {
      question: 'Which method should we choose?',
      answer: 'It depends on your question. We’ll recommend one or a combination on the call.',
    },
    {
      question: 'What data do you need from us?',
      answer: 'Your token model or spreadsheet, vesting schedule and treasury budget.',
    },
    {
      question: 'Can you simulate a token that’s already live?',
      answer: 'Yes. We use your live supply and unlock data as the starting point.',
    },
    {
      question: 'How much does it cost?',
      answer: 'We quote after a 30-minute call. Price depends on the methods and scope.',
    },
    {
      question: 'Is this a price forecast?',
      answer: 'No. Simulations show scenarios and their odds, not price predictions or investment advice.',
    },
    {
      question: 'How is it different from an audit?',
      answer: 'An audit is an expert review of your design. A simulation tests it with numbers across thousands of scenarios.',
    },
  ],
}

const whitepaper = {
  meta: {
    title: 'Whitepaper Writing',
    description:
      'We turn your roadmap, tokenomics and product docs into a clear whitepaper for investors and exchanges.',
    ogTitle: 'Whitepaper Writing | 8Blocks',
    ogDescription:
      'Get a whitepaper investors trust. Complete GitBook document, designed charts and tables, plus an editable Word copy.',
    twitterTitle: 'Whitepaper Writing | 8Blocks',
    twitterDescription: 'We turn your roadmap, tokenomics and product docs into a clear whitepaper.',
  },
  hero: {
    title: 'Get a whitepaper investors trust',
    description:
      'We turn your roadmap, tokenomics and product docs into a clear whitepaper for investors and exchanges.',
    cta: { label: 'Book a free call', href: '/contact' },
  },
  whatGoesIn: {
    title: 'A whitepaper is the reference\ndocument for your project',
    description:
      'Investors, exchanges and your community read it before they buy, list or build on your token. Your deck gets the meeting. Your whitepaper answers the follow-up questions.',
    items: [
      { title: 'Problem and market', description: 'How big is the problem, and who pays to solve it?' },
      { title: 'Product and services', description: 'What do you build, and how does it work today?' },
      { title: 'Technology', description: 'What’s the architecture, and why this chain?' },
      { title: 'Competitors', description: 'Who else solves this, and where are you different?' },
      { title: 'Tokenomics', description: 'Supply, distribution and vesting, drawn as charts.' },
      { title: 'Token utility', description: 'Why does the product need a token?' },
      { title: 'Business model', description: 'Where does revenue come from?' },
      { title: 'Roadmap', description: 'What ships when, and what the raise pays for.' },
      { title: 'Risks and disclaimers', description: 'What could go wrong, stated up front.' },
    ],
  },
  need: {
    title: 'The more complete your materials are, the stronger the whitepaper',
    lead: 'What we need from you:',
    items: ['Roadmap', 'Competitor analysis', 'Business model', 'Tokenomics', 'Technical description', 'Product description'],
    note: {
      prefix: 'No tokenomics yet? Start with',
      link: 'tokenomics design',
      href: '/services/tokenomics',
      suffix: '.',
    },
  },
  deliverables: {
    title: 'What you get',
    items: [
      { title: 'Whitepaper on GitBook', description: 'A complete project document for investors and exchanges.' },
      { title: 'Designed charts and tables', description: 'Distribution, vesting, roadmap and market data, drawn for readers.' },
      { title: 'Word copy', description: 'An editable file for your lawyers, translators and team.' },
    ],
  },
  howItWorks: {
    title: 'How it works',
    steps: [
      { title: 'Intake', description: 'You send materials. We flag gaps.' },
      { title: 'Outline', description: 'We agree the structure with you.' },
      { title: 'Draft', description: 'We write every section.' },
      { title: 'Design', description: 'Charts, tables and GitBook layout.' },
      { title: 'Review and handover', description: 'You comment, we revise. You get GitBook and Word.' },
    ],
  },
  comparison: {
    title: 'Which document does your project need?',
    caption: 'Comparison of one-pager, pitch deck and whitepaper',
    columns: ['One-pager', 'Pitch deck', 'Whitepaper'],
    rows: [
      {
        label: 'Target audience',
        values: ['Investors on first contact', 'Funds in a first meeting', 'Investors in due diligence, exchanges, community'],
      },
      { label: 'Volume', values: ['1 page', '12–15 slides', 'Full project document'] },
      {
        label: 'Sales stage',
        values: ['Cold outreach', 'Before or during the call', 'After interest, before listing and TGE'],
      },
      {
        label: 'What it answers',
        values: ['Should I take a call?', 'Should I invest?', 'Does the project hold up in detail?'],
      },
    ],
    note: {
      prefix: 'Need a deck too? See',
      link: 'pitch deck and one-pager',
      href: '/services/pitch-deck',
      suffix: '.',
    },
  },
  proof: {
    title: 'Why teams work with us',
    stats: [
      { value: '$180M+', label: 'raised by clients before TGE' },
      { value: '9 years', label: 'building token economies' },
      { value: '100+', label: 'partners across exchanges, market making, security and media' },
    ],
  },
  cta: { title: 'Let’s build your whitepaper together.' },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'How much does a crypto whitepaper cost?',
      answer: 'We quote after a 30-minute call. The price depends on the scope and how complete your materials are.',
    },
    {
      question: 'How long does it take?',
      answer: '14–21 days from the moment we have your full materials.',
    },
    {
      question: 'Do we need finished tokenomics first?',
      answer: 'Yes. Tokenomics is one of the inputs. If you don’t have it yet, start with our tokenomics design.',
    },
    {
      question: 'Can you rewrite an existing whitepaper?',
      answer: 'Yes. We use your current document as one of the inputs and rebuild it section by section.',
    },
    {
      question: 'What format do we get?',
      answer: 'The whitepaper on GitBook, with designed charts and tables, plus an editable Word copy.',
    },
    {
      question: 'Is the whitepaper MiCA-compliant?',
      answer: 'We structure it so your legal counsel can adapt it to MiCA. The compliance review itself is done by lawyers.',
    },
  ],
}

const pitchDeck = {
  meta: {
    title: 'Pitch Deck & One-Pager',
    description:
      'Investor deck and one-pager for your next round, written and designed to the standard funds expect in 7 days.',
    ogTitle: 'Pitch Deck & One-Pager | 8Blocks',
    ogDescription:
      'Pitch deck investors take seriously. Storyline, copy and design for your pitch deck and one-pager in 7 days.',
    twitterTitle: 'Pitch Deck & One-Pager | 8Blocks',
    twitterDescription: 'Investor deck and one-pager for your next round, ready in 7 days.',
  },
  hero: {
    title: 'Pitch deck investors take seriously',
    description: 'Investor deck and one-pager for your next round, written and designed to the standard funds expect.',
    cta: { label: 'Book a free call', href: '/contact' },
  },
  slides: {
    title: 'What investors look for\nin a token project deck',
    description: 'A deck has a few minutes to earn the meeting.',
    items: [
      { title: 'Problem', description: 'What breaks today, and who pays to fix it?' },
      { title: 'Thesis', description: 'What do you see that the market has missed?' },
      { title: 'Market', description: 'How big can it get, and why now?' },
      { title: 'Team', description: 'Why can this team deliver?' },
      { title: 'Traction', description: 'What proof do you already have?' },
      { title: 'The raise', description: 'How much, on what terms, and for what?' },
    ],
  },
  narrative: {
    title: 'From your materials to one story for investors',
    description: 'We read everything you have, keep what answers an investor’s questions and cut the rest.',
    labels: { prev: 'Previous step', next: 'Next step' },
    items: [
      { eyebrow: 'Tokenomics to:', title: 'A token case a fund can check against the model' },
      { eyebrow: 'Business plan to:', title: 'The raise and a clear use of funds' },
      { eyebrow: 'Product docs to:', title: 'What you build, said in investor terms' },
      { eyebrow: 'Metrics to:', title: 'Traction that reads as proof' },
      { eyebrow: 'Team and history to:', title: 'The reason this team wins' },
    ],
  },
  deliverables: {
    title: 'What you get',
    items: [
      {
        title: 'Pitch deck',
        description: 'Problem, market, product, tokenomics, team and the raise. Built to hold up in a partner meeting.',
      },
      {
        title: 'One-pager',
        description: 'The investment case on one page: what you build, why now, how much you raise and what for.',
      },
    ],
  },
  howItWorks: {
    title: 'How we work in 7 days',
    steps: [
      { title: 'Brief', description: 'You send materials. We flag gaps.' },
      { title: 'Storyline', description: 'We agree the slide order with you.' },
      { title: 'Copy', description: 'We write every slide and the one-pager.' },
      { title: 'Design', description: 'Both documents, in your brand.' },
      { title: 'Handover', description: 'You comment, we revise, you get the files.' },
    ],
  },
  comparison: {
    title: 'Which document does your project need?',
    caption: 'Comparison of pitch deck, one-pager and whitepaper',
    columns: ['Pitch deck', 'One-pager', 'Whitepaper'],
    rows: [
      {
        label: 'Who reads it',
        values: ['Funds in a first meeting', 'Investors on first contact', 'Investors in due diligence, exchanges, community'],
      },
      { label: 'Length', values: ['Short slide deck', '1 page', 'Full project document'] },
      {
        label: 'When you send it',
        values: ['Before or during the call', 'Cold outreach', 'After interest, before listing and TGE'],
      },
      {
        label: 'What it answers',
        values: ['Should I invest?', 'Should I take a call?', 'Does the project hold up in detail?'],
      },
      {
        label: 'Timeline',
        values: ['7 days, together with the one-pager', '7 days, together with the deck', '14–21 days'],
      },
    ],
    note: {
      prefix: 'Need the full document too? See',
      link: 'whitepaper writing',
      href: '/services/whitepaper-writing',
      suffix: '.',
    },
  },
  proof: {
    title: 'Why teams work with us',
    stats: [
      { value: '$180M+', label: 'raised by clients before TGE' },
      { value: 'Since 2017', label: 'building token economies' },
      { value: '100+', label: 'partners across exchanges, market making, security and media' },
    ],
  },
  cta: { title: 'Let’s build your pitch deck and one-pager.' },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'How much does a crypto pitch deck cost?',
      answer:
        'We quote after a short brief call. The pitch deck and one-pager come as one package. Tokenomics design and a financial model are separate services.',
    },
    {
      question: 'Can you deliver in 7 days?',
      answer: 'Yes. Seven days from the moment we have your materials: day 1 is the brief, day 7 is revisions and handover.',
    },
    {
      question: 'Do you write the deck or only design it?',
      answer: 'Both. We build the storyline, write the copy for every slide and design the deck and the one-pager.',
    },
    {
      question: 'Do we need finished tokenomics first?',
      answer:
        'It helps. We turn your existing model into slides. If you don’t have one yet, start with our tokenomics design and we build the deck from it.',
    },
    {
      question: 'What format do we get?',
      answer: 'PDF ready for investor outreach plus editable source files (Figma or PowerPoint).',
    },
    {
      question: 'Do you send the deck to investors?',
      answer: 'No. The deck and one-pager are for your outreach and meetings. For intros to partners, see our token launch roadmap.',
    },
  ],
}

export const servicePages = { common, tokenomics, audit, consulting, workshop, simulation, whitepaper, pitchDeck }
export type ServicePagesContent = typeof servicePages
