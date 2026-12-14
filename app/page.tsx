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
  keyof Pick<TranslationResult, 'script' | 'ipa'>,
  string,
]> = [
  ['script', 'SERPENT-SCRIPT'],
  ['ipa', 'HISS-SCRIPT'],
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
          <span className="brand-mark" aria-hidden="true" />
          <span>Parseltongue Translator</span>
        </a>
        <span className="reconstruction-note">Film-canon phonology · reconstructed grammar</span>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <h1 id="page-title">Speak in <em>Parseltongue</em></h1>
        <p className="lede">Choose a register and explore the serpent script and its pronunciation.</p>
      </section>

      <section className="translator" id="translator" aria-label="Translator">
        <form className="input-panel" onSubmit={submit}>
          <div className="panel-heading">
            <label htmlFor="source-text">{input.direction === 'EN>PT' ? 'English' : 'Parseltongue'}</label>
            <span className="word-count">
              {input.text.trim() ? input.text.trim().split(/\s+/).length : 0} words
            </span>
          </div>

          <textarea
            id="source-text"
            value={input.text}
            onChange={(event) => setInput({ ...input, text: event.target.value })}
            placeholder="Enter a command, warning, or secret…"
            rows={3}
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
                <option value="NEUTRAL">Neutral</option>
                <option value="THREAT">Threat</option>
                <option value="SUBMISSION">Submission</option>
                <option value="RITUAL">Ritual</option>
              </select>
            </label>
            <label>
              <span>Canon mode</span>
              <select
                value={input.canonMode}
                onChange={(event) => setInput({ ...input, canonMode: event.target.value as TranslationInput['canonMode'] })}
              >
                <option value="FILM">Film</option>
                <option value="BOOK">Book</option>
              </select>
            </label>
            <button type="submit" disabled={!input.text.trim()}>Translate</button>
          </div>
        </form>

        <section className="result-panel" aria-label="Translation" aria-live="polite">
          {result.warnings.map(message => <p key={message}>{message}</p>)}
          {result.script && <dl className="output-list">
            {outputRows.map(([key, label]) => (
              <div className={`output-row output-${key}`} key={key}>
                <dt>{label}</dt>
                <dd>{key === 'ipa' ? `[${result[key]}]` : result[key]}</dd>
              </div>
            ))}
          </dl>}
        </section>
      </section>
    </main>
  );
}
