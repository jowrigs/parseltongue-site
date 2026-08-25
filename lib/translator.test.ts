import assert from 'node:assert/strict';
import { translate } from './translator.ts';

const result = translate({
  text: 'Open. I command you.',
  direction: 'EN>PT',
  register: 'THREAT',
  canonMode: 'FILM',
});

assert.deepEqual(result, {
  script: "Ashhethh-ssi' Ssathha shaesh-eth ssith-esh.",
  ipa: 'aˈʃːeθːsiʔ ‖ ˈsːaθːa ˈʃaeʃeθ ˈsːiθeʃ',
  gloss: 'open-IMP ‖ command speaker-KIN-ERG near.one-KIN',
  back: '"Open, you. Commands, this-speaker-KIN-ERG, the-near-kin-KIN."',
  source: 'lexicon',
  warnings: [],
});

console.log('gold translation check passed');
