interface Action {
  label: string
  href: string
}

export interface RwaMethodologyContent {
  meta: { title: string; description: string }
  hero: { title: string; lead: string; byline: string }
  tocLabel: string
  toc: string[]
  intro: { title: string; text: string; quote: string }
  blocks: {
    title: string
    text: string
    /** Radar labels, clockwise from the top: fees, legal, NAV, liquidity, asset, ownership, regulation, smart contract. */
    labels: string[]
    tips: string[]
    note: string
  }
  scale: { title: string; text: string; labels: string[]; note: string; extra: string }
  grades: { title: string; text: string; formulaLabel: string; formula: string }
  flags: { title: string; text: string }
  process: { title: string; text: string; notes: { lead: string; text: string }[] }
  calculator: {
    title: string
    text: string
    score: string
    flagsLabel: string
    /** Short radar labels of the hypothetical token. */
    labels: string[]
    /** Full block names, for the accessible description. */
    names: string[]
    total: string
    flags: string[]
    effects: string[]
    note: string
    unrated: string
  }
  report: { title: string }
  reply: { title: string; text: string }
  limits: { title: string; paragraphs: string[] }
  cta: { title: string; description: string; primary: Action; secondary: Action }
  /** Text inside the illustrations (red flags, audit conveyor, report folder), keyed by the Russian original. */
  art: Record<string, string>
}

const BLOCK_NAMES = [
  'Fees and net yield',
  'Legal nature and holder rights',
  'NAV and reserve reconciliation',
  'Liquidity and exit',
  'Underlying asset',
  'Ownership chain and custody',
  'Regulation and investor access',
  'Smart contract and technical control',
]

export const rwaMethodology: RwaMethodologyContent = {
  meta: {
    title: 'RWA token audit methodology',
    description:
      'How 8Blocks audits tokenized real-world assets: eight weighted blocks, a 0–3 criterion scale, an AAA–C rating, red flags that override the score, and the issuer’s right of reply.',
  },
  hero: {
    title: 'Our RWA audit method',
    lead: 'An asset is only as reliable as the claim behind it. The audit shows what a holder actually owns and whether they can exit at a fair price.',
    byline: 'Methodology v2 · Applies to all 8Blocks RWA token audits published since October 2026',
  },
  tocLabel: 'On this page',
  toc: [
    'What the audit answers',
    'Eight weighted blocks',
    'Scoring from 0 to 3',
    'From criteria to rating',
    'Red flags',
    'How we run the audit',
    'Rating calculator',
    'What every report contains',
    'Right of reply',
    'Limits of the method',
  ],
  intro: {
    title: 'What our audit answers',
    text: 'A tokenized asset is exactly as reliable as the claim behind it. Our audit answers one question for the holder.',
    quote: 'If something goes wrong, what do you actually own, and can you exit at a fair price?',
  },
  blocks: {
    title: 'Eight blocks, weighted by where holders lose money',
    text: 'Every audit runs through eight scored blocks. The weights follow real loss scenarios.',
    labels: ['Fees', 'Legal', 'NAV', 'Liquidity', 'Asset', 'Ownership', 'Regulation', 'Smart contract'],
    tips: [
      'Every fee layer and what is left for the holder',
      'The claim: against whom and on what legal basis',
      'Who sets the price, who checks it, and whether issuance matches the assets',
      'Redemption windows, suspension rights, market depth, stress scenarios',
      'Quality and fundamentals of what the token represents',
      'The path from investor to asset, the custodian, segregation',
      'Licences, transfer restrictions, prohibited jurisdictions, sanctions',
      'Privileged roles, multisig, timelocks, code audits, bridge dependency',
    ],
    note: 'Fees carry the largest weight because every holder pays them in every scenario. A legal failure or a custody problem is a risk. A fee is a certainty.',
  },
  scale: {
    title: 'Every criterion is scored from 0 to 3',
    text: 'Each block has a fixed list of criteria. No criterion is dropped from the report, even when there is no data.',
    labels: ['Known negative fact', 'Weak or partial', 'Not disclosed by the issuer', 'Sufficient, disclosed', 'Independently verified'],
    note: 'Non-disclosure scores 1.5, not zero. Silence is a data gap, and we score it as a gap. A known negative fact is always scored as a fact.',
    extra: 'Criteria that do not apply to the token are marked “not applicable” and excluded from the calculation.',
  },
  grades: {
    title: 'From criteria to the final rating',
    text: 'The eight block scores add up to a total out of 100. When the rating is assigned, a fractional total is rounded up.',
    formulaLabel: 'Block score',
    formula: 'Sum of criterion scores / (3 × number of scored criteria) × block weight',
  },
  flags: {
    title: 'Red flags change the rating',
    text: 'A high score will not hide a broken foundation. These red flags override the calculation:',
  },
  process: {
    title: 'How we run the audit and assign the rating',
    text: 'Every audit goes through the same eight steps in the same order. The process produces the rating. Nobody decides it in advance.',
    notes: [
      {
        lead: 'Which sources weigh more.',
        text: 'When sources disagree, the higher one wins: independent verification first (auditor, custodian, valuer), then official registers, then on-chain data, then issuer documents, then issuer statements. A score of 3 always requires an independent source.',
      },
      {
        lead: 'What an analyst cannot do.',
        text: 'Score a criterion from memory or from a press release alone, average away a known negative fact, or drop a criterion for lack of data.',
      },
    ],
  },
  calculator: {
    title: 'Rating calculator: how a score becomes a rating',
    text: 'A hypothetical token with fixed block scores. Switch red flags on and off to see how the rating changes.',
    score: 'Score:',
    flagsLabel: 'Red flags',
    labels: ['Fees', 'Legal', 'NAV', 'Liquidity', 'Asset', 'Custody', 'Regulation', 'Tech'],
    names: BLOCK_NAMES,
    total: 'Total',
    flags: ['Fee mismatch', 'SPV not disclosed', 'No legal claim', 'NAV without a valuer', 'Sanctions risk'],
    effects: ['−5 points', 'Cap B', 'Cap C', 'Cap C', 'Not rated'],
    note: 'Caps apply after rounding: a red flag can only lower the rating, never raise it.',
    unrated: 'Sanctions risk stops the assessment: no rating is assigned.',
  },
  report: { title: 'What every report contains' },
  reply: {
    title: 'Issuers get a right of reply',
    text: 'Before publication the issuer receives the list of open questions. Answers backed by documents change the score. Unanswered questions stay in the report as “not disclosed”.',
  },
  limits: {
    title: 'Limits of the method',
    paragraphs: [
      'We work with public data, issuer documents, official registers and on-chain records. We do not audit financial statements, give legal opinions or audit smart-contract code. Where such documents exist, we cite them.',
      'An audit is a snapshot as of its publication date. It is not investment advice or a recommendation to buy, hold or sell.',
    ],
  },
  cta: {
    title: 'See the method in published audits.',
    description: 'Every public audit follows the same eight blocks, scoring scale and red-flag rules described on this page.',
    primary: { label: 'View public audits', href: '/audits' },
    secondary: { label: 'Order an audit', href: '/contact' },
  },
  art: {
    // Red flags
    'Пять красных флагов и их влияние на рейтинг: нет права требования, потолок C; NAV без оценщика, потолок C; SPV не раскрыта, потолок B; расхождение комиссий, −5 баллов; санкционные риски, без рейтинга.':
      'Five red flags and their effect on the rating: no legal claim, cap C; NAV without a valuer, cap C; SPV not disclosed, cap B; fee mismatch, −5 points; sanctions risk, not rated.',
    'Нет права': 'No legal',
    'требования': 'claim',
    'ПОТОЛОК C': 'CAP C',
    'NAV без': 'NAV without',
    'оценщика': 'a valuer',
    'SPV не': 'SPV not',
    'раскрыта': 'disclosed',
    'ПОТОЛОК B': 'CAP B',
    'Расхождение': 'Fee',
    'комиссий': 'mismatch',
    '−5 БАЛЛОВ': '−5 POINTS',
    'Санкционные': 'Sanctions',
    'риски': 'risk',
    'БЕЗ РЕЙТИНГА': 'NOT RATED',
    // Audit conveyor
    'Конвейер аудита: 1. Охват и данные, результат: список источников; 2. Паспорт токена, результат: паспорт токена; 3. Оценка критериев, результат: таблицы критериев; 4. Оценки блоков, результат: выводы; 5. Итоговый балл, результат: исходный итог; 6. Красные флаги, результат: скорректированный итог; 7. Рейтинг, результат: итоговый рейтинг; 8. Ответ, публикация, результат: опубликованный отчёт.':
      'Audit conveyor: 1. Scope and data, result: list of sources; 2. Token passport, result: token passport; 3. Criterion scoring, result: criterion tables; 4. Block scores, result: findings; 5. Total score, result: raw total; 6. Red flags, result: adjusted total; 7. Rating, result: final rating; 8. Reply and publication, result: published report.',
    'ОХВАТ И ДАННЫЕ': 'SCOPE AND DATA',
    'ПАСПОРТ ТОКЕНА': 'TOKEN PASSPORT',
    'ОЦЕНКА КРИТЕРИЕВ': 'CRITERION SCORING',
    'ОЦЕНКИ БЛОКОВ': 'BLOCK SCORES',
    'ИТОГОВЫЙ БАЛЛ': 'TOTAL SCORE',
    'КРАСНЫЕ ФЛАГИ': 'RED FLAGS',
    'РЕЙТИНГ': 'RATING',
    'ОТВЕТ, ПУБЛИКАЦИЯ': 'REPLY, PUBLICATION',
    'ОТЧЁТ': 'REPORT',
    'Собираем юридические документы': 'We collect the issuer’s legal',
    'эмитента, условия размещения,': 'documents, offering terms,',
    'отчёты о резервах и NAV, записи': 'reserve and NAV reports, records',
    'официальных реестров, ончейн-данные': 'from official registers, on-chain data',
    'и смарт-контракт.': 'and the smart contract.',
    'Фиксируем базовые факты: эмитент,': 'We record the basic facts: issuer,',
    'оператор, лицензия, базовый актив,': 'operator, licence, underlying asset,',
    'сеть, контракт, NAV, допуск': 'network, contract, NAV, investor',
    'инвесторов. У каждого поля есть': 'eligibility. Every field has',
    'источник или пометка «не раскрыто».': 'a source or a “not disclosed” mark.',
    'Аналитик оценивает каждый критерий': 'The analyst scores every criterion',
    'восьми блоков по шкале от 0 до 3': 'of the eight blocks from 0 to 3',
    'и записывает вывод и его': 'and records the finding and',
    'источник.': 'its source.',
    'Оценка каждого блока считается': 'Each block score is calculated',
    'по формуле и получает уровень риска:': 'by formula and gets a risk level:',
    'низкий, средний или высокий.': 'low, medium or high.',
    'Оценки восьми блоков суммируются': 'The eight block scores add up',
    'в итог из 100.': 'to a total out of 100.',
    'Проверяем список красных флагов.': 'We check the list of red flags.',
    'Штрафы вычитаются из итога,': 'Penalties are deducted from the total,',
    'потолки ограничивают рейтинг.': 'caps limit the rating.',
    'Скорректированный итог округляется': 'The adjusted total is rounded up',
    'вверх и переводится в шкалу AAA–C.': 'and mapped to the AAA–C scale.',
    'Если действует потолок, побеждает': 'If a cap applies, the lower',
    'более низкий рейтинг.': 'rating wins.',
    'Эмитент получает открытые вопросы.': 'The issuer receives open questions.',
    'Ответы с документами переоцениваются,': 'Answers with documents are rescored,',
    'затем отчёт публикуется': 'then the report is published',
    'с триггерами переоценки.': 'with re-rating triggers.',
    // Report folder
    'Отчёт об аудите в разобранном виде: обложка над семью листами, паспорт токена, вердикт и рейтинг, восемь блоков оценки, матрица рисков, кому подходит, триггеры переоценки, открытые вопросы.':
      'An audit report taken apart: the cover above seven sheets: token passport, verdict and rating, eight scored blocks, risk matrix, who it suits, re-rating triggers, open questions.',
    '07 · ОТКРЫТЫЕ ВОПРОСЫ': '07 · OPEN QUESTIONS',
    '06 · ТРИГГЕРЫ ПЕРЕОЦЕНКИ': '06 · RE-RATING TRIGGERS',
    '05 · КОМУ ПОДХОДИТ': '05 · WHO IT SUITS',
    '04 · МАТРИЦА РИСКОВ': '04 · RISK MATRIX',
    '03 · ВОСЕМЬ БЛОКОВ ОЦЕНКИ': '03 · EIGHT SCORED BLOCKS',
    '02 · ВЕРДИКТ И РЕЙТИНГ': '02 · VERDICT AND RATING',
    '01 · ПАСПОРТ ТОКЕНА': '01 · TOKEN PASSPORT',
    'Отчёт': 'Audit',
    'об аудите': 'report',
  },
}
