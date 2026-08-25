import { validate } from './validator.ts';

export type TranslationInput = {
  text: string;
  direction: 'EN>PT' | 'PT>EN';
  register: 'NEUTRAL' | 'THREAT' | 'SUBMISSION' | 'RITUAL';
  canonMode: 'FILM' | 'BOOK';
};

export type TranslationResult = {
  script: string;
  ipa: string;
  gloss: string;
  back: string;
  source: 'lexicon' | 'model';
  warnings: string[];
};

type Verb = {
  root: string;
  gloss: string;
  back: string;
  imperative: string;
  transitive: boolean;
  ipa: string;
  threatIpa: string;
};

type Noun = {
  form: string;
  ipa: string;
  gloss: string;
  back: string;
  classTag: 'KIN' | 'WARM' | 'STILL';
  pronoun?: boolean;
  loan?: boolean;
};

type Clause = {
  verb: Verb;
  imperative: boolean;
  coiled: boolean;
  question: boolean;
  negated: boolean;
  agent?: Noun;
  object?: Noun;
  obliques: Array<{ noun: Noun; suffix: string; gloss: string; back: string }>;
};

const verbs: Record<string, Verb> = {
  speak: { root: 'hasse', gloss: 'speak', back: 'Speaks', imperative: 'Speak', transitive: false, ipa: 'ˈhasːe', threatIpa: 'ˈhaħsːe' },
  see: { root: 'shesse', gloss: 'see', back: 'Sees', imperative: 'See', transitive: true, ipa: 'ˈʃesːe', threatIpa: 'ˈʃːesːe' },
  open: { root: 'asheth', gloss: 'open', back: 'Opens', imperative: 'Open', transitive: false, ipa: 'ˈaʃeθ', threatIpa: 'aˈʃːeθː' },
  close: { root: 'khessa', gloss: 'close', back: 'Closes', imperative: 'Close', transitive: true, ipa: 'ˈxesːa', threatIpa: 'ˈxːesːa' },
  strike: { root: 'shassa', gloss: 'strike', back: 'Strikes', imperative: 'Strike', transitive: true, ipa: 'ˈʃasːa', threatIpa: 'ˈʃːasːa' },
  seize: { root: "hhara'", gloss: 'seize', back: 'Seizes', imperative: 'Seize', transitive: true, ipa: "ˈħaraʕ", threatIpa: "ˈħaraʕ" },
  come: { root: 'ketha', gloss: 'come', back: 'Comes', imperative: 'Come', transitive: false, ipa: 'ˈkeθa', threatIpa: 'ˈkeθːa' },
  go: { root: 'nessa', gloss: 'go', back: 'Goes', imperative: 'Go', transitive: false, ipa: 'ˈnesːa', threatIpa: 'ˈneħsːa' },
  eat: { root: 'nagath', gloss: 'eat', back: 'Eats', imperative: 'Eat', transitive: true, ipa: 'ˈnagaθ', threatIpa: 'naˈgaθː' },
  command: { root: 'ssatha', gloss: 'command', back: 'Commands', imperative: 'Command', transitive: true, ipa: 'ˈsːaθa', threatIpa: 'ˈsːaθːa' },
};

const verbAliases: Record<string, keyof typeof verbs> = {
  speaks: 'speak', hiss: 'speak', hisses: 'speak',
  sees: 'see', taste: 'see', tastes: 'see',
  opens: 'open',
  closes: 'close', seal: 'close', seals: 'close',
  strikes: 'strike', kill: 'strike', kills: 'strike',
  seizes: 'seize', constrict: 'seize', constricts: 'seize',
  comes: 'come', approach: 'come', approaches: 'come',
  goes: 'go', withdraw: 'go', withdraws: 'go',
  eats: 'eat', take: 'eat', takes: 'eat',
  commands: 'command',
};

const nouns: Record<string, Noun> = {
  i: { form: 'shaesh', ipa: 'ˈʃaeʃ', gloss: 'speaker', back: 'this-speaker', classTag: 'KIN', pronoun: true },
  me: { form: 'shaesh', ipa: 'ˈʃaeʃ', gloss: 'speaker', back: 'this-speaker', classTag: 'KIN', pronoun: true },
  you: { form: 'ssith-esh', ipa: 'ˈsːiθeʃ', gloss: 'near.one', back: 'the-near-kin', classTag: 'KIN', pronoun: true },
  serpent: { form: 'sesh-esh', ipa: 'ˈseʃeʃ', gloss: 'serpent', back: 'serpent', classTag: 'KIN' },
  human: { form: 'ngathla-ath', ipa: 'ˈŋaθla.aθ', gloss: 'warm.blood', back: 'warm-blood', classTag: 'WARM' },
  prey: { form: 'ngathla-ath', ipa: 'ˈŋaθla.aθ', gloss: 'prey', back: 'prey', classTag: 'WARM' },
  'warm one': { form: 'ngathla-ath', ipa: 'ˈŋaθla.aθ', gloss: 'warm.blood', back: 'warm-one', classTag: 'WARM' },
  master: { form: 'ssath-esh', ipa: 'ˈsːaθeʃ', gloss: 'master', back: 'great-one', classTag: 'KIN' },
  blood: { form: 'issh-ikh', ipa: 'ˈiʃːix', gloss: 'blood', back: 'blood', classTag: 'STILL' },
  water: { form: 'essha-ikh', ipa: 'ˈesːha.ix', gloss: 'water', back: 'water', classTag: 'STILL' },
  stone: { form: 'krath-ikh', ipa: 'ˈkraθix', gloss: 'stone', back: 'stone', classTag: 'STILL' },
  secret: { form: 'zhirikh', ipa: 'ˈʒirix', gloss: 'secret', back: 'secret', classTag: 'STILL' },
  chamber: { form: 'zhirikh', ipa: 'ˈʒirix', gloss: 'chamber', back: 'chamber', classTag: 'STILL' },
  time: { form: 'laess-ikh', ipa: 'ˈlaesːix', gloss: 'coiled.time', back: 'coiled-time', classTag: 'STILL' },
  wand: { form: "'andikh", ipa: 'ˈʕandix', gloss: 'wand', back: 'wand', classTag: 'STILL', loan: true },
};

const postpositions: Record<string, { suffix: string; gloss: string; back: string }> = {
  to: { suffix: 'sha', gloss: 'toward', back: 'toward' },
  toward: { suffix: 'sha', gloss: 'toward', back: 'toward' },
  in: { suffix: 'kri', gloss: 'inside', back: 'inside' },
  inside: { suffix: 'kri', gloss: 'inside', back: 'inside' },
  from: { suffix: 'na', gloss: 'away.from', back: 'away-from' },
  with: { suffix: 'zi', gloss: 'with', back: 'with' },
  beneath: { suffix: 'tha', gloss: 'beneath', back: 'beneath' },
  under: { suffix: 'tha', gloss: 'beneath', back: 'beneath' },
  above: { suffix: 'ess', gloss: 'above', back: 'above' },
  over: { suffix: 'ess', gloss: 'above', back: 'above' },
};

const articles = new Set(['a', 'an', 'the']);

function findVerb(word: string): Verb | undefined {
  return verbs[word] ?? verbs[verbAliases[word]];
}

function findNoun(words: string[]): Noun | undefined {
  const phrase = words.filter((word) => !articles.has(word)).join(' ');
  return nouns[phrase];
}

function parseClause(source: string): Clause | undefined {
  const words = source.toLowerCase().match(/[a-z']+/g) ?? [];
  const verbIndex = words.findIndex((word) => Boolean(findVerb(word)));
  if (verbIndex < 0) return undefined;

  const verb = findVerb(words[verbIndex])!;
  const imperative = verbIndex === 0;
  const beforeVerb = words.slice(0, verbIndex);
  const coiled = beforeVerb.includes('will');
  const negated = beforeVerb.includes('not') || words[verbIndex - 1] === 'not';
  const subjectWords = beforeVerb.filter((word) => word !== 'will' && word !== 'not');
  const agent = imperative ? undefined : findNoun(subjectWords);
  if (!imperative && !agent) return undefined;

  const tail = words.slice(verbIndex + 1);
  const firstPostposition = tail.findIndex((word) => Boolean(postpositions[word]));
  const objectWords = firstPostposition < 0 ? tail : tail.slice(0, firstPostposition);
  const object = objectWords.length ? findNoun(objectWords) : undefined;
  if (objectWords.length && !object) return undefined;

  const obliques: Clause['obliques'] = [];
  if (firstPostposition >= 0) {
    let index = firstPostposition;
    while (index < tail.length) {
      const postposition = postpositions[tail[index]];
      if (!postposition) return undefined;
      const next = tail.findIndex((word, candidate) => candidate > index && Boolean(postpositions[word]));
      const end = next < 0 ? tail.length : next;
      const noun = findNoun(tail.slice(index + 1, end));
      if (!noun) return undefined;
      obliques.push({ noun, ...postposition });
      index = end;
    }
  }

  return {
    verb,
    imperative,
    coiled,
    question: source.trim().endsWith('?'),
    negated,
    agent,
    object,
    obliques,
  };
}

function threatForm(root: string): string {
  const tokens = root.match(/shh|thh|khh|ss|sh|th|kh|s|./g) ?? [];
  const lengthenable = tokens.some((token) => ['sh', 'th', 'kh', 's'].includes(token));

  if (lengthenable) {
    return tokens.map((token) => ({ sh: 'shh', th: 'thh', kh: 'khh', s: 'ss' })[token] ?? token).join('');
  }

  const geminateIndex = root.search(/shh|thh|khh|ss/);
  if (geminateIndex >= 0) {
    const vowelIndex = [...root.slice(0, geminateIndex)].findLastIndex((letter) => /[aei]/.test(letter));
    if (vowelIndex >= 0) return `${root.slice(0, vowelIndex + 1)}hh${root.slice(vowelIndex + 1)}`;
  }

  return root;
}

function registeredVerb(verb: Verb, register: TranslationInput['register']): { form: string; ipa: string } {
  if (register === 'THREAT') return { form: threatForm(verb.root), ipa: verb.threatIpa };
  if (register === 'RITUAL') return { form: `${verb.root}-${verb.root}`, ipa: `${verb.ipa} ${verb.ipa}` };
  if (register === 'SUBMISSION') {
    const form = verb.root.replaceAll('shh', 'sh').replaceAll('thh', 'th').replaceAll('khh', 'kh').replaceAll('ss', 's');
    return { form, ipa: verb.ipa.replaceAll('ː', '') };
  }
  return { form: verb.root, ipa: verb.ipa };
}

function registeredNoun(noun: Noun, register: TranslationInput['register']): Noun {
  if (register !== 'THREAT' || noun.classTag !== 'WARM' || noun.pronoun) return noun;
  return {
    ...noun,
    form: threatForm(noun.form),
    ipa: noun.ipa.replaceAll('θ', 'θː'),
  };
}

function renderNoun(noun: Noun, ergative: boolean, register: TranslationInput['register']) {
  const registered = registeredNoun(noun, register);
  return {
    script: `${registered.form}${ergative ? '-eth' : ''}`,
    ipa: `${registered.ipa}${ergative ? 'eθ' : ''}`,
    gloss: `${registered.gloss}-${registered.classTag}${ergative ? '-ERG' : ''}${registered.loan ? ' [LOAN]' : ''}`,
    back: `${registered.back}-${registered.classTag}${ergative ? '-ERG' : ''}`,
  };
}

function renderClause(clause: Clause, register: TranslationInput['register']) {
  const registered = registeredVerb(clause.verb, register);
  const verbPrefixes = `${clause.negated ? 'nekh-' : ''}${clause.coiled ? 'si-' : ''}`;
  const verbSuffix = `${clause.imperative ? '-ssi' : ''}${clause.question ? '-eska' : ''}`;
  const verbGloss = `${clause.negated ? 'NEG-' : ''}${clause.coiled ? 'COILED-' : ''}${clause.verb.gloss}${clause.imperative ? '-IMP' : ''}${clause.question ? '-Q' : ''}`;
  const verbBack = clause.imperative ? clause.verb.imperative : clause.verb.back;
  const script = [`${verbPrefixes}${registered.form}${verbSuffix}`];
  const ipa = [`${clause.negated ? 'nex' : ''}${clause.coiled ? 'si' : ''}${registered.ipa}${clause.imperative ? 'si' : ''}${clause.question ? 'eska' : ''}`];
  const gloss = [verbGloss];
  const back = [clause.coiled ? `Will-${verbBack.toLowerCase()}` : verbBack];

  if (clause.agent) {
    const agent = renderNoun(clause.agent, clause.verb.transitive, register);
    script.push(agent.script); ipa.push(agent.ipa); gloss.push(agent.gloss); back.push(agent.back);
  } else if (clause.imperative) {
    back.push('you');
  }

  if (clause.object) {
    const object = renderNoun(clause.object, false, register);
    script.push(object.script); ipa.push(object.ipa); gloss.push(object.gloss); back.push(object.back);
  }

  for (const oblique of clause.obliques) {
    const noun = renderNoun(oblique.noun, false, register);
    script.push(`${noun.script}-${oblique.suffix}`);
    ipa.push(`${noun.ipa}${oblique.suffix}`);
    gloss.push(`${noun.gloss}-${oblique.gloss}`);
    back.push(`${noun.back}-${oblique.back}`);
  }

  return { script: script.join(' '), ipa: ipa.join(' '), gloss: gloss.join(' '), back: back.join(', ') };
}

export function canTranslateDeterministically(input: TranslationInput): boolean {
  if (!input.text.trim()) return true;
  if (input.direction !== 'EN>PT') return false;
  return (input.text.match(/[^.!?]+[.!?]?/g) ?? []).every((sentence) => Boolean(parseClause(sentence)));
}

export function translate(input: TranslationInput): TranslationResult {
  if (!input.text.trim()) {
    return { script: '', ipa: '', gloss: '', back: '', source: 'lexicon', warnings: [] };
  }

  const clauses = (input.text.match(/[^.!?]+[.!?]?/g) ?? []).map(parseClause);
  if (input.direction !== 'EN>PT' || clauses.some((clause) => !clause)) {
    return {
      script: '', ipa: '', gloss: '', back: '', source: 'lexicon',
      warnings: ['This phrase needs the full translator.'],
    };
  }

  const rendered = clauses.map((clause) => renderClause(clause!, input.register));
  const script = `${rendered.map((clause, index) => `${clause.script[0].toUpperCase()}${clause.script.slice(1)}${index < rendered.length - 1 ? "'" : ''}`).join(' ')}.`;
  const result: TranslationResult = {
    script,
    ipa: rendered.map((clause, index) => `${clause.ipa}${index < rendered.length - 1 ? 'ʔ' : ''}`).join(' ‖ '),
    gloss: rendered.map((clause) => clause.gloss).join(' ‖ '),
    back: `"${rendered.map((clause) => clause.back).join('. ')}."`,
    source: 'lexicon',
    warnings: [],
  };

  result.warnings = validate(result.script);
  return result;
}
