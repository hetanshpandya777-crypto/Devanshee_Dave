// JSON-LD for search engines and AI answer engines (the brief's "Schema Markup (SEO/AEO)").
// Person on the front page and the profile; the Service list on the services page and the front page.
import { about, person, profiles, seo, services } from '../content/site';
import { SITE, BASE } from '../../site.config';

const home = `${SITE}${BASE}/`;
const personId = `${home}#person`;

export const personSchema = {
  '@type': 'Person',
  '@id': personId,
  name: person.name,
  jobTitle: person.role,
  description: seo.description,
  url: home,
  image: `${home}img/portrait-384.jpg`,
  address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
  knowsLanguage: about.languages,
  knowsAbout: about.industries,
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'National Institute of Mass Communication & Journalism (NIMCJ)' },
    { '@type': 'CollegeOrUniversity', name: 'Gujarat University' },
  ],
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Postgraduate Diploma', name: 'Postgraduate Diploma in Mass Communication & Journalism' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Degree', name: 'Bachelor of Commerce (B.Com)' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Certification', name: 'NISM Module VIII – Equity Derivatives', recognizedBy: { '@type': 'Organization', name: 'National Institute of Securities Markets' } },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Certification', name: 'NISM-Series-X-A (Level 1)', recognizedBy: { '@type': 'Organization', name: 'National Institute of Securities Markets' } },
  ],
  sameAs: [
    ...profiles.map((p) => p.url),
    'https://tradetreasurypayments.com/posts/author/devanshee-dave',
    'https://tradetreasurypayments.com/experts/devanshee-dave',
    'https://www.fiditimes.com/author/devanshee-dave/',
  ],
};

export const serviceSchema = services.map((s) => ({
  '@type': 'Service',
  name: s.name,
  description: s.text,
  serviceType: s.name,
  provider: { '@id': personId },
  areaServed: ['India', 'United Kingdom', 'United States', 'Canada'],
}));

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
