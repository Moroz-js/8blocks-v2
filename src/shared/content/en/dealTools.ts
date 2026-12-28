// Copy for the two EN single-page deal tools:
// - /product/rwa-deal-compare
// - /product/buyback-coverage

export const rwaDealCompareContent = {
  meta: {
    title: 'RWA Deal Compare — Fixed Loan vs Revenue Share',
    description:
      'Compare a classic fixed-payment loan and a revenue share on your business numbers: cash left in a normal and weak month, and how long repayment takes.',
  },
  hero: {
    title: 'RWA Deal Compare',
    description:
      'Your business needs money and there are two offers on the table: a classic loan and a revenue share, the structure most tokenized deals use. Put in your numbers and see which one your cash flow can carry.',
    audience: 'For business owners choosing how to finance growth.',
  },
  scheme: {
    title: 'Same money, two ways to pay it back',
    intro:
      'An example: a business raises EUR\u00a0200\u00a0000 and pays back EUR\u00a0240\u00a0000. It earns EUR\u00a085\u00a0000 in a normal month and EUR\u00a070\u00a0000 in a weak one. Costs are EUR\u00a060\u00a0000 either way, so EUR\u00a025\u00a0000 or EUR\u00a010\u00a0000 is left. The payment comes out of what is left.',
    legendPrefix: 'Each bar is the money left after costs that month:',
    legend: [
      { tone: 'payment' as const, label: 'goes to the payment' },
      { tone: 'keep' as const, label: 'you keep' },
      { tone: 'short' as const, label: 'what the payment needs on top' },
    ],
    cards: [
      {
        id: 'loan',
        title: 'Offer 1: fixed loan',
        subtitle: 'You pay EUR\u00a012\u00a0000 every month, whatever you earned.',
        normal: {
          label: 'Normal month',
          outcome: 'You keep EUR\u00a013\u00a0000',
          outcomeTone: 'good' as const,
          widthPct: 100,
          segments: [
            { flex: 12000, tone: 'payment' as const },
            { flex: 13000, tone: 'keep' as const },
          ],
          note: 'Payment due: EUR\u00a012\u00a0000. Left after costs: EUR\u00a025\u00a0000.',
        },
        weak: {
          label: 'Weak month',
          outcome: 'EUR\u00a02\u00a0000 short',
          outcomeTone: 'bad' as const,
          widthPct: 48,
          segments: [
            { flex: 10000, tone: 'payment' as const },
            { flex: 2000, tone: 'short' as const },
          ],
          note: 'Payment due: EUR\u00a012\u00a0000. Left after costs: only EUR\u00a010\u00a0000.',
        },
        months: {
          label: 'Months to pay it all back',
          value: '20 months',
          solid: 20,
          faint: 0,
          total: 29,
          note: 'One block is one month. EUR\u00a0240\u00a0000 at EUR\u00a012\u00a0000 a month.',
        },
      },
      {
        id: 'share',
        title: 'Offer 2: revenue share',
        subtitle: 'You pay 12% of revenue, month by month.',
        normal: {
          label: 'Normal month',
          outcome: 'You keep EUR\u00a014\u00a0800',
          outcomeTone: 'good' as const,
          widthPct: 100,
          segments: [
            { flex: 10200, tone: 'payment' as const },
            { flex: 14800, tone: 'keep' as const },
          ],
          note: 'Payment due: 12% of EUR\u00a085\u00a0000 = EUR\u00a010\u00a0200. Left after costs: EUR\u00a025\u00a0000.',
        },
        weak: {
          label: 'Weak month',
          outcome: 'You keep EUR\u00a01\u00a0600',
          outcomeTone: 'good' as const,
          widthPct: 40,
          segments: [
            { flex: 8400, tone: 'payment' as const },
            { flex: 1600, tone: 'keep' as const },
          ],
          note: 'Payment due: 12% of EUR\u00a070\u00a0000 = EUR\u00a08\u00a0400. Left after costs: EUR\u00a010\u00a0000.',
        },
        months: {
          label: 'Months to pay it all back',
          value: '24 to 29 months',
          solid: 24,
          faint: 5,
          total: 29,
          note: 'One block is one month. 24 if every month is normal, up to 29 if months are weak (lighter blocks).',
        },
      },
    ],
    takeaway:
      'The loan ends sooner, but in a weak month it asks for more than the business has. The revenue share bends with revenue and takes longer. The tool runs the same check on your numbers.',
  },
  calculator: {
    numbersTitle: 'Your numbers',
    groups: {
      business: 'Your business, EUR per month',
      money: 'The money, EUR',
      fixed: 'Offer 1: fixed loan, EUR',
      share: 'Offer 2: revenue share',
    },
    fields: {
      revN: {
        label: 'Revenue, normal month',
        tip: 'Money the business brings in during a typical month, before any costs.',
      },
      revS: {
        label: 'Revenue, weak month',
        tip: 'Revenue in a bad month: low season, a lost client, a late payment. Both offers are tested against it.',
      },
      costs: {
        label: 'Monthly costs',
        tip: 'Everything you pay each month to run the business: salaries, rent, suppliers. Without the financing payment.',
      },
      amount: {
        label: 'You raise',
        tip: 'The money you receive from the lender or the investors today.',
      },
      total: {
        label: 'You pay back in total',
        tip: 'Everything you return over the whole deal: the amount raised plus interest or investor return. For a revenue share this is the cap: payments stop when you reach it.',
      },
      pay: {
        label: 'Monthly payment',
        tip: 'The fixed instalment from the loan offer. It is the same every month, whatever the revenue.',
      },
      share: {
        label: 'Share of revenue, %',
        tip: "The percentage of each month's revenue that goes to investors until the total is paid back.",
      },
    },
    fixedCardTitle: 'Offer 1: fixed loan',
    shareCardTitle: 'Offer 2: revenue share',
    needsReserve: 'needs reserve',
    noRepayment: 'No repayment',
    rows: {
      fixPayN: { label: 'Payment, normal month', tip: 'The fixed monthly payment from the loan offer.' },
      fixPayS: { label: 'Payment, weak month', tip: 'A loan payment does not change when revenue drops.' },
      shPayN: { label: 'Payment, normal month', tip: 'Revenue of a normal month times the share of revenue.' },
      shPayS: {
        label: 'Payment, weak month',
        tip: 'Revenue of a weak month times the share of revenue. Lower revenue, lower payment.',
      },
      cashNormal: {
        label: 'Cash left, normal month',
        tip: 'Revenue of that month minus monthly costs minus the payment. Below zero means the gap comes out of your reserve.',
      },
      cashWeak: {
        label: 'Cash left, weak month',
        tip: 'Revenue of that month minus monthly costs minus the payment. Below zero means the gap comes out of your reserve.',
      },
    },
    disclaimer: 'Illustrative model. It does not include taxes, fees or legal costs.',
  },
  cta: {
    title: 'Have a real offer on the table?',
    description:
      'Digital Assets Strategy starts from your numbers: structure, investor rights and the path to issuance.',
    primary: { label: 'Discuss your deal', href: '/contact' },
    secondary: { label: 'Check readiness first', href: '/product/tokenization-readiness' },
  },
  faq: {
    title: 'Questions about the tool',
    items: [
      {
        question: 'What are the two offers?',
        answer:
          'Offer 1 is a classic loan: you get the money and pay a fixed instalment every month. Offer 2 is a revenue share: investors give you the money and you pay them an agreed percentage of monthly revenue until an agreed total is reached. Most tokenized financing deals for a business use the second structure.',
      },
      {
        question: 'Where do I get the numbers?',
        answer:
          'Revenue and costs come from your own books. The payment, the share of revenue and the total to pay back come from the offers you received. No offers yet? Keep the examples and change one number at a time to see what matters.',
      },
      {
        question: 'Why does the weak month matter?',
        answer:
          'A fixed payment stays the same when revenue drops, so a weak month can push cash below zero and the gap has to come from your reserve. A revenue share shrinks together with revenue, but you pay for longer.',
      },
      {
        question: 'Are my numbers saved?',
        answer:
          'No. Nothing is sent anywhere, the calculation runs in your browser. Reload the page and the fields return to the examples.',
      },
    ],
  },
} as const

export const buybackCoverageContent = {
  meta: {
    title: 'Buyback Coverage — Token Unlock Sell Pressure vs Buyback',
    description:
      'Put in your unlock size, token price and protocol revenue to see what share of expected selling your buyback can absorb and what revenue full coverage requires.',
  },
  hero: {
    title: 'Buyback Coverage',
    description:
      'A token unlock is coming and some holders will sell. Put in your numbers and see how much of that selling your buyback can absorb, and what revenue it takes to absorb all of it.',
    audience: 'For founders of protocols with revenue and an unlock ahead.',
  },
  scheme: {
    title: 'Selling after an unlock against your buyback',
    intro:
      'An example. After an unlock holders sell tokens, and your buyback buys tokens. Both are amounts in dollars, so one can be measured against the other.',
    sellingCard: {
      title: '1. What the unlock puts on the market',
      steps: [
        { op: '', value: '1\u00a0000\u00a0000', label: 'tokens unlocking', mobileLabel: 'Tokens unlocking', tone: 'normal' as const },
        { op: '×', value: '$0.60', label: 'token price', mobileLabel: 'Token price', tone: 'normal' as const },
        { op: '×', value: '25%', label: 'sold after unlock', mobileLabel: 'Sold after unlock', tone: 'normal' as const },
        { op: '=', value: '$150\u00a0000', label: 'expected selling', mobileLabel: 'Expected selling', tone: 'bad' as const },
      ],
      note: 'The share sold is your own estimate. Try a calm case and a bad one.',
    },
    budgetCard: {
      title: '2. What your buyback takes off the market',
      steps: [
        { op: '', value: '$200\u00a0000', label: 'monthly revenue', mobileLabel: 'Monthly revenue', tone: 'normal' as const },
        { op: '×', value: '15%', label: 'goes to buybacks', mobileLabel: 'Goes to buybacks', tone: 'normal' as const },
        { op: '=', value: '$30\u00a0000', label: 'buyback budget a month', mobileLabel: 'Buyback budget a month', tone: 'normal' as const },
      ],
      note: 'The share of revenue you spend on buying tokens back, every month.',
    },
    coverageCard: {
      title: '3. Coverage: the buyback absorbs 20% of the selling',
      sellingLabel: 'Expected selling',
      sellingValue: '$150\u00a0000',
      budgetLabel: 'Buyback budget a month',
      budgetValue: '$30\u00a0000',
      notCovered: 'Not covered: $120\u00a0000',
      scaleNote:
        'Both bars are on one dollar scale: what is sold after one unlock against one month of buybacks. What is not covered stays on the market and presses on the price.',
      bigPct: '20%',
      bigSub: 'of the expected selling is covered: $30\u00a0000 out of $150\u00a0000',
      fullBefore: 'Full coverage takes 5 times more: ',
      fullAmount: '$1\u00a0000\u00a0000',
      fullAfter: ' in monthly revenue at the same 15%, or 75% of the revenue you have now.',
    },
    takeaway: 'The tool does this with your numbers and shows the revenue you need for full coverage.',
  },
  calculator: {
    numbersTitle: 'Your numbers',
    groups: {
      unlock: 'The unlock',
      buyback: 'Your buyback',
    },
    fields: {
      tokens: {
        label: 'Tokens unlocking',
        tip: 'How many tokens become free to sell on the unlock date. Take the number from your vesting schedule.',
      },
      price: {
        label: 'Token price, $',
        tip: 'The market price you expect around the unlock date.',
      },
      sold: {
        label: 'Sold after unlock, %',
        tip: 'Your assumption: what share of the unlocked tokens holders will sell. Try a calm scenario and a bad one.',
      },
      revenue: {
        label: 'Monthly revenue, $',
        tip: 'What the protocol earns in a month.',
      },
      share: {
        label: 'Revenue for buybacks, %',
        tip: 'The share of monthly revenue you spend on buying tokens back from the market.',
      },
    },
    resultTitle: 'Coverage',
    resultSub: 'of the expected selling is absorbed by your buyback',
    rows: {
      pressure: {
        label: 'Selling after the unlock',
        tip: 'Tokens unlocking × token price × share sold after the unlock.',
      },
      budget: {
        label: 'Buyback budget per month',
        tip: 'Monthly revenue × share of revenue for buybacks.',
      },
      needed: {
        label: 'Revenue needed for full coverage',
        tip: 'Selling after the unlock ÷ share of revenue for buybacks.',
      },
    },
    disclaimer: 'The share sold after the unlock is your own assumption. The tool does not predict price.',
  },
  cta: {
    title: 'Want the full picture?',
    description: 'A tokenomics audit checks supply, demand and incentives together, not just one unlock.',
    primary: { label: 'Talk to an auditor', href: '/contact' },
    secondary: { label: 'About the Tokenomics Audit', href: '/services/audit' },
  },
  faq: {
    title: 'Questions about the tool',
    items: [
      {
        question: 'What does the tool show, and what does it not?',
        answer:
          'It compares two numbers: the dollar value of tokens you expect to be sold after an unlock, and the monthly budget your revenue gives to buybacks. It does not predict price, market depth or how holders will actually behave. The share sold is your own assumption.',
      },
      {
        question: 'Where do I get the unlock size?',
        answer:
          'From your vesting schedule: the number of tokens that become free to sell on the unlock date. No schedule yet? Build one in the Tokenomics Calculator and take the figure for the month you care about.',
      },
      {
        question: 'Are my numbers saved?',
        answer:
          'No. Nothing is sent anywhere, the calculation runs in your browser. Reload the page and the fields return to the examples.',
      },
    ],
  },
} as const
