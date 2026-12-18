import { useEffect, useRef, useState } from 'react';

/** The composing room: set a line of type by hand, then pull a proof.
    Metal type is cast mirror-image, so the line sits backwards in the stick; the proof prints it the right way round.
    The text box is the real control (keyboard and screen readers use it); the stick and the proof are its picture. */
const MAX = 14;
const SUGGEST = ['PLAIN WORDS', 'NO JARGON', 'HOLD THE FRONT', 'STOP PRESS'];
const NOTES = [
  'Proof pulled. The sub-editor nods.',
  'Hot off the stick, right way round.',
  'Ink dry. Not a single buzzword on the sheet.',
  'Spelled right, set straight, sent to press.',
  'The compositor is quietly proud.',
];
const clean = (s: string) => s.toUpperCase().replace(/[^A-Z0-9 ,.!?&'’-]/g, '').replace(/\s{2,}/g, ' ').slice(0, MAX);

export default function ComposingStick() {
  const [line, setLine] = useState('PLAIN WORDS');
  const [proof, setProof] = useState<{ text: string; n: number } | null>(null);
  const first = useRef(true);
  useEffect(() => { first.current = false; }, []);

  const pull = () => {
    const text = line.trim();
    if (!text) return;
    setProof((p) => ({ text, n: (p?.n ?? -1) + 1 }));
  };
  const note = proof ? NOTES[proof.n % NOTES.length] : '';

  return (
    <div className="compose">
      <form className="compose__form" onSubmit={(e) => { e.preventDefault(); pull(); }}>
        <label htmlFor="compose-line" className="kicker">Set a line, up to {MAX} characters</label>
        <div className="compose__row">
          <input id="compose-line" className="compose__input" value={line} maxLength={MAX} autoComplete="off" spellCheck={false}
            onChange={(e) => setLine(clean(e.target.value))} />
          <button type="submit" className="btn btn-solid" disabled={!line.trim()}>Pull a proof</button>
        </div>
        <div className="compose__try">
          <span className="kicker text-grey">Try</span>
          {SUGGEST.map((s) => <button key={s} type="button" className="chip" aria-pressed={line === s} onClick={() => setLine(s)}>{s.toLowerCase()}</button>)}
          <button type="button" className="chip" onClick={() => setLine('')}>distribute the type</button>
        </div>
      </form>

      {/* The stick: one sort per character, mirrored and set right to left; point at a sort to see its face the right way round. */}
      <div className="stick" aria-hidden="true" style={{ ['--n' as string]: Math.max(line.length, 8) }}>
        {line.split('').map((ch, i) => ch === ' '
          ? <span key={`s${i}`} className="sort sort--space" />
          : (
            <span key={`${i}-${ch}`} className={`sort${first.current ? '' : ' is-new'}`} style={{ ['--i' as string]: i }}>
              <span className="sort__face">{ch}</span><span className="sort__top" /><span className="sort__side" />
            </span>
          ))}
        {!line && <span className="stick__empty">The stick is empty. Type a line to set it.</span>}
      </div>

      <div className="proof" aria-live="polite">
        {proof ? (
          <div key={proof.n} className="proof__sheet">
            <span className="proof__roller" aria-hidden="true" />
            <p className="proof__line misreg">{proof.text}</p>
            <p className="proof__note">{note}</p>
          </div>
        ) : (
          <p className="proof__blank">The proofing press is waiting. Pull a proof to print your line.</p>
        )}
      </div>
    </div>
  );
}
