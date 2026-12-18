import type { Topic } from './types';

// Every fact traces to CONTENT.md. Copy marked SIGN-OFF needs Devanshee's approval (see the final report).

export const person = {
  name: 'Devanshee Dave',
  firstName: 'Devanshee',
  lastName: 'Dave',
  role: 'Content Writer',
  email: 'devansheedave1995@gmail.com',
  location: 'India',
};

export const profiles = [
  // From the "Connect"/"LinkedIn" links on her Trade Treasury Payments and FiDi Times author pages.
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/devanshee-dave/' },
  { label: 'Medium', url: 'https://medium.com/@devansheedave' },
];

/** Nameplate and motto (motto set by the brief). */
export const nameplate = { the: 'The', name: 'Devanshee Dave', after: 'Dispatch', motto: 'A collection of thoughts, stories and words, thoughtfully put together.' };

export const hero = {
  headline: ['Plain words for', 'complicated money.'],
  intro:
    'Financial writer and editor with 7.5+ years of covering markets, the economy and investments, in articles, scripts, newsletters and threads.',
  /** Cover lines: her own sentences, each opening the piece it comes from. */
  coverLines: [
    { quote: 'India vs. Pakistan cricket matches were less dramatic than this!', on: 'on bonds and fixed deposits', slug: 'bonds-vs-fds' },
    { quote: 'The market speaks to us through price, but its vocabulary is emotional.', on: 'on fear and greed', slug: 'stock-market-ballad' },
    { quote: 'Who doesn’t like free food, right?', on: 'on crypto airdrops', slug: 'crypto-airdrops' },
  ],
};

export const about = {
  // Verbatim from her Medium profile bio.
  statement: 'I like good strong words that mean something.',
  statementSource: 'From her Medium profile',
  // SIGN-OFF: first-person bio shaped from her author pages. [Text](url) becomes an inline source link.
  paragraphs: [
    'I’m a financial writer and editor from India, with more than seven and a half years of covering markets, the economy and investments. I report for [Trade Treasury Payments](https://tradetreasurypayments.com/experts/devanshee-dave), and I have written for [FiDi Times](https://www.fiditimes.com/author/devanshee-dave/) on fintech, banking, payments and investing.',
    'The work runs from a guest article in [The Financial Express](https://www.financialexpress.com/money/fathers-day-2023-how-much-money-should-you-have-before-planning-to-become-a-dad-3129712/), credited to me as a personal finance content specialist, to company blogs, newsletters, YouTube and reel scripts (some of them in Hinglish) and threads built for the scroll. The subject is nearly always money. The job is always the same: say it plainly enough that the reader gets to the end.',
  ],
  portraitAlt: 'Devanshee Dave, smiling, in a black leather jacket in front of a wall of ivy',
};

export const topics: Topic[] = [
  { id: 'personal-finance', name: 'Personal finance', line: 'Retirement, tax, health cover and the Diwali bonus, written for the person holding the money.' },
  { id: 'markets', name: 'Markets & investing', line: 'Anomalies, bonds, market history and the emotions behind the chart, checked against the data.' },
  { id: 'fintech', name: 'Fintech & banking', line: 'Open finance, RegTech, BNPL and the systems quietly rewiring how money moves.' },
  { id: 'crypto', name: 'Crypto & blockchain', line: 'Airdrops, tokens and regulation, explained from first principles.' },
  { id: 'trade', name: 'Trade & treasury', line: 'Tariffs, trade finance and development money, reported as it happens.' },
  { id: 'business', name: 'Business & advisory', line: 'Accounting, consulting, company stories and Gulf markets, for firms that need to sound like experts.' },
];

export const formatsLine =
  'In whatever form the reader needs: long reads, news reports, newsletters, YouTube and reel scripts in English and Hinglish, threads and carousels.';

// SIGN-OFF: written in her voice; makes no factual claims.
export const approach = [
  { name: 'Understand', text: 'Who is reading, what do they already know, and what should they be able to do when they finish? I start with the reader, not the topic.' },
  { name: 'Research', text: 'Filings, rate tables, regulator notes, decades of index data if that is what it takes. The argument has to survive the numbers.' },
  { name: 'Find the story', text: 'Every dry subject has a way in: a bridge from Norse myth, a cricket match, a free sample at the mall. I look for the image that makes the idea stay.' },
  { name: 'Write', text: 'Short sentences, plain words, one idea at a time, whether it becomes a long read, a short reel script or thirteen posts.' },
  { name: 'Refine', text: 'Cut what the reader does not need, check every figure again, and read it aloud. If it sounds like a textbook, it goes back.' },
];

/** Every year traced in CONTENT.md ("Journey"). */
export const journey = [
  { year: '2017', title: 'Writing on Medium', text: 'An explainer on how elections move Indian markets.', url: 'https://medium.com/@devansheedave/factors-affecting-indian-markets-and-economy-part-i-the-big-fat-elections-live-indian-news-daily-b08ccc0dc011' },
  { year: '2020', title: 'DataDrivenInvestor and ILLUMINATION', text: 'Market history, LIBOR, Bitcoin and the 2008 crisis, published in Medium’s finance and essay publications.' },
  { year: '2023', title: 'The Financial Express', text: 'A guest article on the cost of becoming a father, credited as Personal Finance Content Specialist.' },
  { year: '2024–25', title: 'Company blogs', text: 'Accounting, trade and compliance explainers for GJM & Co.; she has also written for ZR Consultants.' },
  { year: '2026', title: 'FiDi Times and Trade Treasury Payments', text: 'Fintech and banking features for FiDi Times, and reporting on trade, treasury and payments as a reporter at Trade Treasury Payments.' },
];

export const offBeat = {
  intro: 'Not everything is about money. On Medium she also writes stories, music lists and notes on rest. Move your pointer through the ivy and it leans out of your way.',
  pieces: [
    { title: 'Top 15 Underrated Gems of Music', where: 'ILLUMINATION', date: 'June 2020', url: 'https://medium.com/illumination/top-15-underrated-gems-of-music-cd6769ee45dc' },
    { title: 'Once Upon A Time In Pandemic', where: 'ILLUMINATION', date: 'May 2020', url: 'https://medium.com/illumination/once-upon-a-time-in-pandemic-61d75292e943' },
    { title: 'Eat, Sleep, Self-care, Repeat', where: 'Change Your Mind Change Your Life', date: 'May 2020', url: 'https://medium.com/change-your-mind/eat-sleep-self-care-repeat-reduce-the-guilt-of-unproductivity-61f77153592a' },
  ],
};

export const contact = {
  heading: ['Got a story worth telling?', 'Let’s find the words.'],
  text: 'Columns, explainers, scripts, or a newsletter that needs a voice. Write to me directly.',
};

export const ui = {
  skip: 'Skip to content',
  contents: 'Contents',
  close: 'Close',
  exploreWork: 'Explore my work',
  letsTalk: 'Let’s talk',
  allWork: 'All',
  emptyFilter: 'Nothing filed here yet. The intern has been notified.',
  showAll: 'Show all pieces',
  openPiece: 'Read',
  copyEmail: 'Copy email',
  copied: 'Copied',
  copyFailed: 'Copy didn’t work. Select the address instead.',
  backToTop: 'Back to the front page',
  readerClose: 'Close reader',
  firstLines: 'First lines',
};

/** The paper's sections: each is a real page with its own colour (data-accent), section letter (folio) and plain-language label. */
export const nav = [
  { id: 'front', path: '', label: 'Front Page', plain: 'Home', short: 'Front', accent: 'ink', letter: 'A', teaser: '' },
  { id: 'work', path: 'work/', label: 'The Archive', plain: 'Work', short: 'Archive', accent: 'navy', letter: 'B', teaser: 'Bylines, briefs and drafts. Bring tea; there is a lot of it.' },
  { id: 'about', path: 'about/', label: 'The Profile', plain: 'About', short: 'Profile', accent: 'olive', letter: 'C', teaser: 'Who writes like this? We tracked her down. She was at her desk.' },
  { id: 'services', path: 'services/', label: 'Classifieds', plain: 'What I write', short: 'Classifieds', accent: 'oxblood', letter: 'D', teaser: 'Six beats, set as classified ads. Reply to any of them.' },
  { id: 'approach', path: 'approach/', label: 'The Editorial', plain: 'Approach', short: 'Editorial', accent: 'ochre', letter: 'E', teaser: 'An op-ed on how a piece gets made. No sausages involved.' },
  { id: 'experience', path: 'experience/', label: 'The Record', plain: 'Experience', short: 'Record', accent: 'teal', letter: 'F', teaser: 'Where the words have appeared, in order, with links for the sceptics.' },
  { id: 'garden', path: 'garden/', label: 'The Garden', plain: 'Off the beat', short: 'Garden', accent: 'rose', letter: 'G', teaser: 'Living ivy that leans out of your way. Go on, wave at it.' },
  { id: 'contact', path: 'contact/', label: 'Letters', plain: 'Contact', short: 'Letters', accent: 'vermilion', letter: 'H', teaser: 'Letters to the editor. Have a story in mind? Write in.' },
] as const;
export type NavItem = (typeof nav)[number];

/** The plain-words glossary on the front page. Every definition is quoted word for word from her own piece (`slug`),
    a portfolio sample or her Medium essays, never from publication-owned articles. */
export const glossary = [
  { term: 'Airdrop', pos: 'n.', slug: 'crypto-airdrops', def: 'Crypto or blockchain startups use airdrops as a marketing tactic to spread awareness about their tokens, NFTs, etc., among investors by offering them to users for free. It is the same as a salon offering a free makeover or a brand offering you trial products.' },
  { term: 'Blockchain', pos: 'n.', slug: 'crypto-in-india', def: 'The data is stored in the form of a block, and such blocks get interjected with one another through an invisible chain, and thus the name blockchain.' },
  { term: 'Bond', pos: 'n.', slug: 'bonds-vs-fds', def: 'A bond is a fixed-income instrument in which, as an investor, you are lending money to the issuer of the bond in return for interest income at the time of maturity, along with the principal amount.' },
  { term: 'Fat finger error', pos: 'n.', slug: 'history-rhymes', def: 'Fat Finger Error is the error caused by entering the wrong value in the mathematical calculation.' },
  { term: 'FIRE', pos: 'abbr.', slug: 'fire-volatility', def: 'The core principle of FIRE is to aggressively save and invest a large portion of your income, typically 50-70%, with the goal of retiring much earlier than the traditional retirement age.' },
  { term: 'Flash crash', pos: 'n.', slug: 'history-rhymes', def: '…flash crash means when the price of a company or a whole market fall drastically for a few minutes and come back to normal…' },
  { term: 'GIFT NIFTY', pos: 'n.', slug: 'gift-nifty', def: "GIFT NIFTY is a futures contract based on India's benchmark Nifty 50 index, traded exclusively on the NSE International Exchange in GIFT City, Gujarat." },
  { term: 'January effect', pos: 'n.', slug: 'january-effect', def: 'The January Effect suggests that in the month of January the stock prices witness higher mean returns than in the other months of the year.' },
  { term: 'LIBOR', pos: 'abbr.', slug: 'libor-saga', def: 'LIBOR is one of the most important benchmark interest rates at which borrowings take place in the international interbank market for short-term loans.' },
  { term: 'Strait of Hormuz', pos: 'n.', slug: 'strait-of-hormuz', def: 'The Strait of Hormuz is a strategic chokepoint between the Persian Gulf and the Arabian Sea, just 33 km wide at its narrowest point.' },
] as const;

/** A little newspaper humour; none of it is a claim about her work. */
export const humour = {
  forecast: 'Forecast: clear skies, zero jargon',
  price: 'Price: free. Tips accepted in strong verbs.',
  correction: 'Corrections: an earlier draft of this page contained the word “synergy”. We regret the error.',
  colophon: 'No adjectives were harmed in the making of this edition.',
  spiked: 'This page was spiked by the editor.',
  emptyFilter: 'Nothing filed here yet. The intern has been notified.',
};

/* ───────── Front-page features (every fact traces to CONTENT.md) ───────── */

/** Editorial offerings: what she writes, grouped by form. `formats` match the formats in work.ts; `example` opens in the reader. */
export const offerings = [
  {
    name: 'Long reads & columns',
    icon: 'nib',
    line: 'Explainers, analysis and guest columns that take one hard idea and make it obvious.',
    formats: ['Article', 'News report', 'Analysis', 'Essay', 'Company blog'],
    example: 'bonds-vs-fds',
  },
  {
    name: 'Scripts & reels',
    icon: 'reel',
    line: 'YouTube and reel scripts in English and Hinglish, written to be said out loud.',
    formats: ['Video script', 'YouTube script', 'Reel script'],
    example: 'airline-economics',
  },
  {
    name: 'Newsletters & social',
    icon: 'letter',
    line: 'Newsletters, threads and carousels for readers who scroll before they sip their chai.',
    formats: ['Newsletter', 'Thread', 'Carousel'],
    example: 'trump-tariffs-thread',
  },
] as const;

/** "Meet the writer": every answer is assembled from her own profiles (noted on the page). */
export const interview = [
  { q: 'What does she cover?', a: 'Markets, the economy, investments and more, as a financial writer and editor with 7.5+ years of experience.' },
  { q: 'Why words?', a: '“I like good strong words that mean something, so trying to share some of it.” (her Medium profile)' },
  { q: 'Where can we read her?', a: 'Trade Treasury Payments, FiDi Times, a guest article in The Financial Express, and on Medium since 2017.' },
  { q: 'In which languages?', a: 'English, and Hinglish for several of her video scripts.' },
];

/** Common inquiries (answers are facts from CONTENT.md, or plainly jokes). */
export const faq = [
  { q: 'What does she write about?', a: 'Six beats: personal finance, markets and investing, fintech and banking, crypto and blockchain, trade and treasury, and business and advisory writing.' },
  { q: 'Which formats?', a: 'Long reads, news reports, newsletters, YouTube and reel scripts, threads and carousels.' },
  { q: 'Can she write in Hinglish?', a: 'Yes. Several of the video scripts in her archive are written in Hinglish.' },
  { q: 'How do I commission a piece?', a: 'Place a notice in the Classifieds, or write to her directly at devansheedave1995@gmail.com.' },
  { q: 'Is the ivy real?', a: 'It is drawn live by your browser. Please do not water the screen.' },
];

export const letters = {
  head: 'Letters to the editor',
  body: 'Our letters page is empty and our editor is getting lonely. Have a story she should write, or one she should read? Write in.',
};
