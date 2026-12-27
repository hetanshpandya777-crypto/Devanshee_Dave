/** The brief asks for the email to be obfuscated: in the built HTML it is written as character entities,
    so simple address harvesters that grep the page for "name@domain" miss it, while browsers show it normally. */
export const ent = (s: string) => [...s].map((c) => `&#${c.codePointAt(0)};`).join('');

/** A mailto link as raw HTML (use with set:html), with the address encoded in both the href and the text. */
export const mailtoHtml = (email: string, attrs: string, text?: string) =>
  `<a href="${ent('mailto:' + email)}" ${attrs}>${text ?? ent(email)}</a>`;
