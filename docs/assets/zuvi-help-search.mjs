const fillerWords = new Set('a am an and are but can could do does for how i in is it just like me my of on please should the they to was what why will with would you your zuvi have has there any someone something about actually versus vs compare comparison'.split(' '));

export function normalize(value) {
  return value.toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
    .replace(/\b(?:cannot|can not)\b/g, 'cant')
    .replace(/\b(?:sign ?in|log ?in)\b/g, 'login')
    .replace(/\b(?:sign ?up|registration|register)\b/g, 'signup')
    .replace(/\b(?:screen ?share|screensharing|screen sharing)\b/g, 'screenshare')
    .replace(/\bpicture in picture\b/g, 'pip');
}

function oneEditAway(term, word) {
  if (Math.abs(term.length - word.length) > 1) return false;
  let index = 0;
  while (index < Math.min(term.length, word.length) && term[index] === word[index]) index++;
  if (term.length === word.length) {
    return term.slice(index + 1) === word.slice(index + 1) ||
      (term[index] === word[index + 1] && term[index + 1] === word[index] &&
        term.slice(index + 2) === word.slice(index + 2));
  }
  const longer = term.length > word.length ? term : word;
  const shorter = term.length > word.length ? word : term;
  return longer.slice(index + 1) === shorter.slice(index);
}

export function findHelpMatches(items, vocabulary, phrase) {
  if (!phrase) return items;
  const words = phrase.split(' ');
  const terms = [...new Set(words.filter(word => !fillerWords.has(word)))];
  if (!terms.length) return [];
  const last = words.at(-1);
  const variants = new Map();
  for (const term of terms) {
    if (vocabulary.has(term)) continue;
    const alternatives = [...vocabulary].filter(word =>
      (term === last && term.length >= 3 && word.startsWith(term)) ||
      (term.length >= 4 && word.length >= 4 && oneEditAway(term, word)));
    variants.set(term, alternatives);
  }

  const ranked = items.map(item => {
    const title = new Set(item.questionText.split(' '));
    const aliases = new Set(item.aliases.split(' '));
    const scores = terms.map(term => {
      if (title.has(term)) return 8;
      if (aliases.has(term)) return 5;
      if (item.words.has(term)) return 2;
      const matches = (variants.get(term) || []).filter(word => item.words.has(word));
      if (matches.some(word => title.has(word))) return 4;
      if (matches.some(word => aliases.has(word))) return 3;
      return matches.length ? 1 : 0;
    });
    const matched = scores.filter(Boolean).length;
    const strong = scores.filter(score => score >= 3).length;
    const phraseScore = item.questionText.includes(phrase) ? 18 : item.aliases.includes(phrase) ? 12 : 0;
    return {item, matched, strong, score: phraseScore + scores.reduce((total, score) => total + score, 0)};
  });
  const complete = ranked.filter(match => match.matched === terms.length && match.strong > 0);
  const results = complete.length ? complete : ranked.filter(match =>
    terms.length >= 3 && match.strong >= 2 && match.matched >= Math.ceil(terms.length * .8));
  return results.sort((a, b) => b.matched - a.matched || b.score - a.score).map(match => match.item);
}

export function productQuestionId(phrase) {
  if (/\b(?:tv|television)\b/.test(phrase)) return 'watch-on-tv';
  if (/\b(?:video|movie|file)\b/.test(phrase) && /\b(?:uploaded|upload|cloud storage)\b/.test(phrase) &&
      !/\b(?:speed|bandwidth|subtitle|subtitles|audio|photo)\b/.test(phrase)) return 'source-upload-cloud';
  if (/\b(?:playback|video)\b.*\b(?:doesnt|does not|wont|will not|cant) (?:start|play)\b/.test(phrase)) {
    return 'only-my-screen-paused';
  }
  if (/\b(?:cant|cannot|unable to) join (?:a |the |my )?(?:room|screening)\b/.test(phrase) &&
      !/\b(?:voice|full|removed|blocked)\b/.test(phrase)) return 'invite-link';
  if (/\b(?:need|require|create|make)\b.*\b(?:account|login|signup)\b/.test(phrase) &&
      !/\b(?:netflix|discord|plex|teleparty)\b/.test(phrase)) return 'zuvi-login';
  const productOverview = /^(?:why (?:is|use|choose|pick) zuvi|why zuvi(?: is)?|what (?:is zuvi|makes zuvi)|how is zuvi)(?: the best| best| so good| good| better| different| special| great| worth using| good for(?: movie nights?)?)?$/;
  if (productOverview.test(phrase) || /^(?:is zuvi (?:any )?good|is zuvi worth (?:it|using))$/.test(phrase)) {
    return 'why-zuvi';
  }
}
