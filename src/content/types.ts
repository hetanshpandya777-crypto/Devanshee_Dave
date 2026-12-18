export type TopicId = 'personal-finance' | 'markets' | 'fintech' | 'crypto' | 'trade' | 'business';

export interface Topic {
  id: TopicId;
  name: string;
  /** One line on what she writes here. */
  line: string;
}

/** published = her byline or credit; written-for = unsigned company blog she lists as hers; sample = her own public sample doc */
export type PieceKind = 'published' | 'written-for' | 'sample';

export interface Piece {
  slug: string;
  title: string;
  kind: PieceKind;
  format: string;
  topic: TopicId;
  /** Publication, client or medium as it brands itself. */
  outlet: string;
  /** Display date, only when the source shows one. */
  date?: string;
  language?: 'Hinglish';
  /** Our own words. */
  summary: string;
  /** Verbatim, under 15 words. */
  quote?: string;
  /** Verbatim opening paragraph(s); only for her own samples. [Bracketed] text is a stage direction. */
  excerpt?: string[];
  /** A sourcing note shown in the reader margin. */
  note?: string;
  url: string;
  /** Visible link text, e.g. "Read on FiDi Times". */
  linkLabel: string;
}
