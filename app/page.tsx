'use client';

import { FormEvent, useState } from 'react';
import {
  translate,
  type TranslationInput,
  type TranslationResult,
} from '../lib/translator';

const initialInput: TranslationInput = {
  text: 'Open. I command you.',
  direction: 'EN>PT',
  register: 'THREAT',
  canonMode: 'FILM',
};

const outputRows: Array<[
  keyof Pick<TranslationResult, 'script' | 'ipa' | 'gloss' | 'back'>,
  string,
]> = [
  ['script', 'SERPENT-SCRIPT'],
  ['ipa', 'HISS-SCRIPT'],
  ['gloss', 'GLOSS'],
  ['back', 'BACK'],
];

export default function Home() {
  const [input, setInput] = useState(initialInput);
  const [result, setResult] = useState(() => translate(initialInput));

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (input.text.trim()) setResult(translate(input));
  }

  return (
    <main className="site-shell">
      <header className="masthead">
        <a className="brand" href="#translator" aria-label="Parseltongue Translator home">
          <span className="brand-mark" aria-hidden="true">S</span>
          <span>Parseltongue Translator</span>
        </a>
        <span className="reconstruction-note">Film-canon phonology · reconstructed grammar</span>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <p className="eyebrow">Serpent-tongue, reconstructed with discipline</p>
        <h1 id="page-title">Say precisely what<br />a serpent would.</h1>
        <p className="lede">
          Translate between English and Parseltongue with visible phonology,
          grammar, and a literal back-translation.
        </p>
      </section>

      <section className="translator" id="translator" aria-label="Translator">
        <form className="input-panel" onSubmit={submit}>
          <div className="panel-heading">
            <div>
              <p className="panel-kicker">Source</p>
              <h2>English text</h2>
            </div>
            <span className="word-count">
              {input.text.trim() ? input.text.trim().split(/\s+/).length : 0} words
            </span>
          </div>

          <label className="sr-only" htmlFor="source-text">Text to translate</label>
          <textarea
            id="source-text"
            value={input.text}
            onChange={(event) => setInput({ ...input, text: event.target.value })}
            placeholder="Enter a command, warning, or secret…"
            rows={7}
          />

          <div className="controls">
            <label>
              <span>Direction</span>
              <select
                value={input.direction}
                onChange={(event) => setInput({ ...input, direction: event.target.value as TranslationInput['direction'] })}
              >
                <option value="EN>PT">English → Parseltongue</option>
                <option value="PT>EN">Parseltongue → English</option>
              </select>
            </label>
            <label>
              <span>Register</span>
              <select
                value={input.register}
                onChange={(event) => setInput({ ...input, register: event.target.value as TranslationInput['register'] })}
              >
                <option>NEUTRAL</option>
                <option>THREAT</option>
                <option>SUBMISSION</option>
                <option>RITUAL</option>
              </select>
            </label>
            <label>
              <span>Canon mode</span>
              <select
                value={input.canonMode}
                onChange={(event) => setInput({ ...input, canonMode: event.target.value as TranslationInput['canonMode'] })}
              >
                <option>FILM</option>
                <option>BOOK</option>
              </select>
            </label>
          </div>

          <button type="submit">Translate <span aria-hidden="true">→</span></button>
        </form>

        <section className="result-panel" aria-labelledby="result-title" aria-live="polite">
          <div className="panel-heading">
            <div>
              <p className="panel-kicker">Translation</p>
              <h2 id="result-title">Four-part reading</h2>
            </div>
            <span className="source-badge">Lexicon</span>
          </div>

          <dl className="output-list">
            {outputRows.map(([key, label]) => (
              <div className={`output-row output-${key}`} key={key}>
                <dt>{label}</dt>
                <dd>{key === 'ipa' ? `[${result[key]}]` : result[key]}</dd>
              </div>
            ))}
          </dl>
        </section>
      </section>

      <footer>
        <p>Reconstructed language · Canon forms are identified in the full analysis.</p>
        <p>No decorative hissing. Every form must earn its place.</p>
      </footer>
    </main>
  );
}
