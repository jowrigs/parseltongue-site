const labials = /[pbmfvw]/i;
const roundedVowels = /[ou]/i;
const consonants = /shh|thh|khh|ss|sh|zh|th|dh|kh|hh|ng|[szh'nlrtkdgy]/gi;
const fricatives = new Set([
  'shh', 'thh', 'khh', 'ss', 'sh', 'zh', 'th', 'dh', 'kh', 'hh',
  's', 'z', 'h', "'",
]);

export function validate(script: string): string[] {
  const warnings: string[] = [];

  if (labials.test(script)) warnings.push('Contains a forbidden labial consonant.');
  if (roundedVowels.test(script)) warnings.push('Contains a forbidden rounded vowel.');

  for (const word of script.match(/[a-z']+/gi) ?? []) {
    const sounds = word.match(consonants) ?? [];
    const fricativeCount = sounds.filter((sound) => fricatives.has(sound.toLowerCase())).length;

    if (sounds.length && (fricativeCount === 0 || fricativeCount * 2 < sounds.length)) {
      warnings.push(`Fricative density is too low in “${word}”.`);
    }
  }

  return warnings;
}
