/** Renders verbatim excerpt paragraphs; [bracketed] text in scripts is a stage direction, set small in muted olive. */
export function Excerpt({ paragraphs, className = '' }: { paragraphs: string[]; className?: string }) {
  return (
    <div className={`excerpt ${className}`}>
      {paragraphs.map((para, i) => (
        <p key={i}>
          {para.split(/(\[[^\]]+\])/).map((part, j) =>
            part.startsWith('[') ? (
              <span key={j} className="stage">
                {part}
              </span>
            ) : (
              part
            ),
          )}
        </p>
      ))}
    </div>
  );
}

/** The first sentence of a piece's own text, for the "first lines" preview. */
export function firstLine(p: { excerpt?: string[]; quote?: string; summary: string }) {
  const src = p.excerpt?.[0]?.replace(/\[[^\]]+\]\s*/g, '');
  if (src) {
    const m = src.match(/^.+?[.!?](?=\s|$)/);
    return { text: m ? m[0] : src, verbatim: true };
  }
  if (p.quote) return { text: `“${p.quote}”`, verbatim: true };
  return { text: p.summary, verbatim: false };
}
