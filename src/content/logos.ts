// BRIEF, section 2: "Featured In" and client logos, in two labelled rows.
// Logos are the owners' own files, shown in greyscale with their colour on hover; they belong to their owners.
// `h` is a display height in rem, set where a logo needs balancing by eye, `w`/`hpx` the file's intrinsic size.
// Client logos were taken from each company's own site (Dec 2026) and normalised in public/img/logos/clients/:
// trimmed, 160px tall WebP; white-only lettering darkened to ink and solid boxes knocked out so every logo reads on paper.
// Without `h`, the display height is balanced from the logo's proportions (wide wordmarks sit lower, compact marks taller).
// `word` adds the name in type beside a symbol-only logo.
export interface Logo { name: string; src: string; w: number; hpx: number; h?: number; word?: boolean }
export const logoHeight = (l: Logo) => l.h ?? Math.min(2.1, Math.max(1, Math.sqrt(7.2 / (l.w / l.hpx))));

export const featured: { label: string; logos: Logo[] }[] = [
  {
    label: 'Publications & media',
    logos: [
      { name: 'Trade Treasury Payments', src: 'img/logos/trade-treasury-payments.webp', w: 300, hpx: 110, h: 2.5 },
      { name: 'FiDi Times', src: 'img/logos/fidi-times.webp', w: 400, hpx: 108, h: 1.9 },
      { name: 'The Financial Express', src: 'img/logos/financial-express.svg', w: 200, hpx: 23, h: 1.45 },
      { name: 'DataDrivenInvestor', src: 'img/logos/clients/datadriveninvestor.webp', w: 133, hpx: 160, word: true },
      { name: 'Qrius', src: 'img/logos/clients/qrius.webp', w: 735, hpx: 160 },
      { name: 'Vyaapaar Samachar (Gujarat Samachar)', src: 'img/logos/clients/gujarat-samachar.webp', w: 826, hpx: 160, h: 1.4 },
    ],
  },
  {
    label: 'Brokerages, wealthtech & corporate clients',
    logos: [
      { name: 'Dhan', src: 'img/logos/clients/dhan.webp', w: 447, hpx: 160 },
      { name: 'Upstox', src: 'img/logos/clients/upstox.webp', w: 558, hpx: 160 },
      { name: 'Kotak Securities', src: 'img/logos/clients/kotak-securities.webp', w: 913, hpx: 160, h: 1.2 },
      { name: 'HDFC Securities', src: 'img/logos/clients/hdfc-securities.webp', w: 530, hpx: 160 },
      { name: 'Sharekhan', src: 'img/logos/clients/sharekhan.webp', w: 1108, hpx: 160, h: 1.15 },
      { name: 'Indiabulls', src: 'img/logos/clients/indiabulls.webp', w: 722, hpx: 136, h: 1.05 },
      { name: '5paisa', src: 'img/logos/clients/5paisa.webp', w: 748, hpx: 160 },
      { name: 'Alice Blue', src: 'img/logos/clients/alice-blue.webp', w: 374, hpx: 160 },
      { name: 'Arihant Capital Markets', src: 'img/logos/clients/arihant-capital.webp', w: 619, hpx: 160, h: 1.45 },
      { name: 'Tata Capital', src: 'img/logos/clients/tata-capital.webp', w: 830, hpx: 160 },
      { name: 'StockGro', src: 'img/logos/clients/stockgro.webp', w: 539, hpx: 160 },
      { name: 'Scripbox', src: 'img/logos/clients/scripbox.webp', w: 590, hpx: 160 },
      { name: 'Vested', src: 'img/logos/clients/vested.webp', w: 520, hpx: 160 },
      { name: 'Edelweiss Insurance', src: 'img/logos/clients/edelweiss-life.webp', w: 696, hpx: 160 },
      { name: 'VAR Capital', src: 'img/logos/clients/var-capital.webp', w: 1186, hpx: 160 },
      { name: 'Phronesis Partners', src: 'img/logos/clients/phronesis-partners.webp', w: 1062, hpx: 160 },
      { name: 'YourFirst.ca', src: 'img/logos/clients/yourfirst.webp', w: 993, hpx: 148 },
      { name: 'Line', src: 'img/logos/clients/line.webp', w: 228, hpx: 132, h: 1.45 },
      { name: '80 dB Communications', src: 'img/logos/clients/80-db-communications.webp', w: 294, hpx: 160, h: 1.55 },
      { name: 'Notion Press', src: 'img/logos/clients/notion-press.webp', w: 720, hpx: 160 },
      { name: 'ZR Consultants', src: 'img/logos/zr-consultants.webp', w: 600, hpx: 111, h: 1.6 },
    ],
  },
];
