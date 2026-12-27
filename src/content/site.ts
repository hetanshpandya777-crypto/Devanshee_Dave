import type { Topic } from './types';

// Every fact traces to CONTENT.md. Copy marked BRIEF is word for word from Devanshee's own
// "Website Design & Content Brief" (December 2026), which is the source for her titles, years, clients and credentials.

export const person = {
  name: 'Devanshee Dave',
  firstName: 'Devanshee',
  lastName: 'Dave',
  role: 'Financial Journalist, Editor & Content Strategist',
  email: 'devansheedave1995@gmail.com',
  location: 'Ahmedabad, Gujarat, India',
  /** BRIEF: shown next to the location. */
  reach: 'Working with clients globally',
};

/** BRIEF: <title> and meta description of the front page. */
export const seo = {
  title: 'Devanshee Dave | Financial Journalist, Editor & Content Strategist',
  description:
    'Financial journalist and content strategist with 9.7+ years of experience across capital markets, trade finance, fintech, and personal finance for global brands in India, the U.K., the U.S., and Canada.',
};

export const profiles = [
  // From the "Connect"/"LinkedIn" links on her Trade Treasury Payments and FiDi Times author pages.
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/devanshee-dave/' },
  { label: 'Medium', url: 'https://medium.com/@devansheedave' },
];

/** Nameplate and motto (motto set by the brief). */
export const nameplate = { the: 'The', name: 'Devanshee Dave', after: 'Dispatch', motto: 'A collection of thoughts, stories and words, thoughtfully put together.' };

/** BRIEF, section 1 (hero). */
export const hero = {
  eyebrow: ['Financial Journalist', 'Editor', 'Content Strategist'],
  headline: ['Translating Complex Finance into', 'Clear, Compelling Narratives.'],
  intro:
    'With 9.7+ years of experience across global markets, fintech, trade finance, capital markets, and personal finance, I help publications, brokerages, wealth-techs, and CXOs turn technical insights into high-impact stories.',
  tagline: 'Think like a wise man, communicate in the language of the people.',
  /** The line is widely credited to W. B. Yeats; we say so rather than pass it off as hers. */
  taglineNote: 'Her working motto, after W. B. Yeats',
  ctaPrimary: 'Explore Portfolio',
  ctaSecondary: 'Hire Me for Your Next Project',
  stats: [
    { n: '9.7+', unit: 'Years', line: 'Financial Journalism, Editing & Strategy' },
    { n: '4+', unit: 'Global Markets', line: 'India, U.K., U.S., and Canada' },
    { n: '12+', unit: 'Leading Brands', line: 'Top Indian Brokerages, AMCs & Fintechs' },
    { n: 'Multi-', unit: 'Format', line: 'Articles, Research, SEO/AEO, Scripts & Books' },
  ],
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
  // BRIEF, section 3: her bio, word for word. [Text](url) would become an inline link.
  paragraphs: [
    'I am a financial journalist, editor, and content strategist with over 9.7 years of experience covering financial and capital markets, trade finance, fintech, crypto, accounting, alternative investments, startups, technology, and automobiles.',
    'Backed by a Bachelor of Commerce degree and a Postgraduate Diploma in Mass Communication & Journalism, I bridge technical financial literacy with accessible storytelling. Over the years, I have reported for global trade publications, shaped CXO thought leadership, managed editorial calendars for BFSI and tech brands, edited books across global English standards, and crafted SEO- and AEO-optimized content for some of India’s largest brokerage houses and wealth management platforms.',
    'Whether it is an institutional deep dive on cross-border payments, an explainer on retirement planning, or a punchy short-form video script for retail investors, my focus stays the same: clarity, accuracy, and audience impact.',
  ],
  /** BRIEF: core industries covered (tag pills). */
  industries: ['BFSI & Capital Markets', 'Trade & Treasury Finance', 'FinTech & RegTech', 'Personal Finance & WealthTech', 'Crypto & Digital Assets', 'Alternative Investments', 'Accounting & Taxation', 'Macroeconomics & Policy', 'Tech & Startups', 'Automobile'],
  /** BRIEF: education and certifications box. */
  education: [
    { title: 'Postgraduate Diploma in Mass Communication & Journalism', where: 'National Institute of Mass Communication & Journalism (NIMCJ)', note: 'Dissertation: The Transition of LIBOR' },
    { title: 'Bachelor of Commerce (B.Com)', where: 'Gujarat University' },
  ],
  certifications: [
    { title: 'NISM Module VIII – Equity Derivatives & NISM-Series-X-A (Level 1)' },
    { title: 'Additional finance training (LinkedIn Learning)', note: 'Financial Modelling Foundations, Excel for Investment Professionals, Algorithmic Trading & Stocks Essential Training, Financial Forecasting with Big Data, Finance Foundations' },
  ],
  languages: ['English', 'Hindi', 'Gujarati'],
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

/** BRIEF, section 5: "How We Can Work Together". `section` links a service to its samples ('all' = the whole portfolio,
    '' = none on the site yet). The order matches `contact.projectTypes`, which "Reply to this ad" preselects. */
export const services = [
  { name: 'Financial Journalism & Long-Form Editorial Blog/Article Writing', icon: 'nib', section: 'all', text: 'Reported news, industry analyses, research papers (SPACs, ESG, macroeconomics), annual earnings breakdowns, IPO coverage, and executive Q&As for global publications and B2B brands.' },
  { name: 'Executive Ghostwriting & Thought Leadership', icon: 'quill', section: '', text: 'Authored op-eds, LinkedIn positioning, and strategic commentary for CXOs, fintech founders, fund managers, and PR agencies.' },
  { name: 'Content Strategy, SEO & AEO Writing/Editing', icon: 'calendar', section: '', text: 'Monthly/quarterly content calendars, high-volume editorial management, and SEO/AEO-optimized web content engineered for top brokerages, AMCs, and accounting firms.' },
  { name: 'Video Scripts & Financial Social Copy', icon: 'reel', section: 'short-scripts', text: 'Engaging short-form video scripts (YouTube, Reels, LinkedIn) and educational carousels that simplify investing, trading, and personal finance for retail audiences.' },
  { name: 'Book Editing & Multilingual Adaptation', icon: 'book', section: '', text: 'Structural and copy editing aligned with U.S., U.K., and World English standards, plus nuanced Gujarati/Hindi-to-English editorial translation.' },
] as const;

/** BRIEF, section 6: career timeline, newest first. */
export const career = [
  { role: 'Freelance Financial Writer & Editor', org: '', when: 'Oct 2023 – Present', text: 'Full-time editorial partner for global publications (including Trade Treasury Payments), top Indian brokerages, AMCs, and thought leaders covering blogs, articles, content calendars, and scripts.' },
  { role: 'Manager – Content', org: '80 dB Communications', when: 'Jan 2022 – Oct 2023', text: 'Led content strategy, CXO thought leadership, client servicing, and monthly/quarterly/annual authored calendars across BFSI, fintech, tech, and startups.' },
  { role: 'Global Finance Writer (U.S., U.K. & Canada)', org: '', when: '2021 – 2022', text: 'Produced personal finance, retirement, mortgage, ESG, SPACs, and monthly market summaries for Line (San Francisco), Phronesis Partners (Boston), VAR Capital (London), and YourFirst.ca (Canada).' },
  { role: 'Freelance Book & Content Editor', org: '', when: '2020 – 2022', text: 'Edited multi-genre books for Notion Press (U.S./U.K./World English standards) and edited 8,000+ words daily across fintech, edtech, and startups for Pepper Content.' },
  { role: 'Accounting, Journalism & Economics Foundations', org: '', when: '2017 – 2020', text: 'Wrote international accounting/taxation SEO content (Meru Accounting), policy and financial market series (Qrius / The Indian Economist), and finance/banking reporting and translation (Vyaapaar Samachar, Gujarat Samachar; Copy Hub).' },
];

/** BRIEF, section 4: the portfolio's filter tabs. A tab with no pieces yet stays hidden until one is added. */
export const portfolioSections = [
  { id: 'trade', name: 'Trade & Treasury' },
  { id: 'fintech-ai', name: 'FinTech & AI' },
  { id: 'markets-wealthtech', name: 'Markets & WealthTech' },
  { id: 'personal-finance', name: 'Personal Finance' },
  { id: 'auto', name: 'Auto' },
  { id: 'long-scripts', name: 'Long Scripts' },
  { id: 'short-scripts', name: 'Short Scripts' },
] as const;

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
  { year: '2023', title: 'The Financial Express, Tickertape and Finology Insider', text: 'A guest article on the cost of becoming a father, credited as Personal Finance Content Specialist, and bylined explainers on investing in gold.' },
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

/** BRIEF, section 7. */
export const contact = {
  heading: ['Let’s Tell Your Story', 'Clearly.'],
  text: 'Available for freelance assignments, retainers, editorial consulting, and contractual projects globally.',
  projectTypes: ['Editorial / Journalism', 'Ghostwriting & Thought Leadership', 'Content Strategy & SEO/AEO', 'Video Scripts & Social Copy', 'Book Editing', 'Other'],
  submit: 'Send Inquiry',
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
  { id: 'work', path: 'work/', label: 'The Archive', plain: 'Portfolio', short: 'Archive', accent: 'navy', letter: 'B', teaser: 'Bylines, briefs, scripts and drafts, filed by beat. Bring tea; there is a lot of it.' },
  { id: 'about', path: 'about/', label: 'The Profile', plain: 'About', short: 'Profile', accent: 'olive', letter: 'C', teaser: 'Who writes like this? We tracked her down. She was at her desk.' },
  { id: 'services', path: 'services/', label: 'Classifieds', plain: 'Services', short: 'Classifieds', accent: 'oxblood', letter: 'D', teaser: 'Five ways to work together, set as classified ads. Reply to any of them.' },
  { id: 'approach', path: 'approach/', label: 'The Editorial', plain: 'Approach', short: 'Editorial', accent: 'ochre', letter: 'E', teaser: 'An op-ed on how a piece gets made. No sausages involved.' },
  { id: 'experience', path: 'experience/', label: 'The Record', plain: 'Experience', short: 'Record', accent: 'teal', letter: 'F', teaser: 'The career so far, from Vyaapaar Samachar to Trade Treasury Payments, with links for the sceptics.' },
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
  { q: 'What does she cover?', a: 'Capital markets, trade finance, fintech, crypto, accounting, alternative investments, startups, technology and automobiles, as a financial journalist, editor and content strategist with 9.7+ years of experience.' },
  { q: 'Why words?', a: '“I like good strong words that mean something, so trying to share some of it.” (her Medium profile)' },
  { q: 'Where can we read her?', a: 'Trade Treasury Payments, FiDi Times, a guest article in The Financial Express, and on Medium since 2017.' },
  { q: 'In which languages?', a: 'English, Hindi and Gujarati, with Hinglish for several of her video scripts.' },
];

/** Common inquiries (answers are facts from CONTENT.md, or plainly jokes). */
export const faq = [
  { q: 'What does she write about?', a: 'BFSI and capital markets, trade and treasury finance, fintech and RegTech, personal finance and wealthtech, crypto, alternative investments, accounting and taxation, macroeconomics, tech and startups, and automobiles.' },
  { q: 'Which formats?', a: 'Reported news and long-form articles, research, executive ghostwriting, SEO/AEO web content, video scripts, social copy, and book editing.' },
  { q: 'Can she write in Hinglish?', a: 'Yes. Several of the video scripts in her archive are written in Hinglish.' },
  { q: 'How do I commission a piece?', a: 'Send an inquiry from the Letters page with your project type, brief and timeline. She works with clients in India, the U.K., the U.S. and Canada.' },
  { q: 'Is the ivy real?', a: 'It is drawn live by your browser. Please do not water the screen.' },
];

export const letters = {
  head: 'Letters to the editor',
  body: 'Our letters page is empty and our editor is getting lonely. Have a story she should write, or one she should read? Write in.',
};
