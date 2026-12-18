import { about } from '../content/site';
import { asset } from '../lib/hooks';
import { SectionHead } from './ui/SectionHead';
import { Reveal } from './ui/Reveal';

/** Turns [text](url) in a paragraph into an inline source link that opens in a new tab. */
function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <a key={i} href={m[2]} target="_blank" rel="noopener" className="link-under">
        {m[1]}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ) : (
      part
    );
  });
}

/** Her portrait, in colour, as supplied (cropped head to waist). */
function Portrait() {
  return (
    <figure>
      <picture className="photo">
        <source type="image/avif" srcSet={`${asset('img/portrait-320.avif')} 320w, ${asset('img/portrait-384.avif')} 384w`} sizes="(min-width: 768px) 24rem, 90vw" />
        <source type="image/webp" srcSet={`${asset('img/portrait-320.webp')} 320w, ${asset('img/portrait-384.webp')} 384w`} sizes="(min-width: 768px) 24rem, 90vw" />
        <img src={asset('img/portrait-384.jpg')} width={384} height={480} alt={about.portraitAlt} loading="lazy" decoding="async" />
      </picture>
      <figcaption className="caption">Devanshee Dave.</figcaption>
    </figure>
  );
}

export function About() {
  return (
    <section id="about" className="section" data-accent="olive" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHead id="about" dek="Meet the writer" />
        <h2 id="about-title" className="sec-title mt-6">
          Good, strong <em>words</em>
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 lg:col-span-4">
            <Portrait />
          </div>
          <div className="md:col-span-7 lg:col-span-8">
            <Reveal>
              <blockquote>
                <p className="pull">
                  <span className="q">“</span>
                  {about.statement}
                  <span className="q">”</span>
                </p>
                <footer className="label mt-3">{about.statementSource}</footer>
              </blockquote>
            </Reveal>
            <div className="story columns-2 dropcap mt-8">
              {about.paragraphs.map((p, i) => (
                <p key={i} className={i ? 'mt-4' : ''}>{withLinks(p)}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
