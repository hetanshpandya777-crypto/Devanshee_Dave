export interface Item {
  id: string; title: string; kind: 'published' | 'written-for' | 'sample'; format: string; topic: string; section?: string; url?: string; linkLabel?: string;
  outlet: string; date?: string; sortDate?: string; language?: string; summary: string; quote?: string; first?: string; href: string;
}
