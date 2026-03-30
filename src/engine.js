/**
 * Cockney Rhyming Slang Translation Engine
 *
 * Pure client-side translator — no LLM, no API calls.
 * Uses dictionary lookup with randomized selection, multi-word phrase matching,
 * phonetic cockney accent transforms, and optional filler injection.
 */

import { SLANG_DICTIONARY, COCKNEY_FILLERS, COCKNEY_PREFIXES, COCKNEY_SUFFIXES } from './dictionary.js';

// ========== CONFIGURATION ==========

const DEFAULT_CONFIG = {
  mode: 'full',          // 'full' = full rhyming phrase, 'short' = abbreviated (traditional), 'mixed' = random mix
  naughtyLevel: 'all',   // 'clean', 'cheeky', 'naughty', 'all'
  accentify: true,       // Apply cockney accent transforms (droppin' h's, etc.)
  addFillers: true,      // Randomly inject cockney expressions
  fillerDensity: 0.15,   // Probability of inserting filler after a sentence
  addPrefix: false,      // Add a cockney prefix to the whole text
  addSuffix: false,      // Add a cockney suffix to the whole text
  preserveCase: true,    // Try to maintain original capitalization patterns
};

// ========== UTILITY FUNCTIONS ==========

function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function coinFlip(probability = 0.5) {
  return Math.random() < probability;
}

/**
 * Seeded random for reproducible results (optional).
 * Uses a simple xorshift128 PRNG.
 */
class SeededRandom {
  constructor(seed) {
    this.state = [seed, seed ^ 0xDEADBEEF, seed ^ 0x12345678, seed ^ 0xCAFEBABE];
  }

  next() {
    let t = this.state[3];
    const s = this.state[0];
    this.state[3] = this.state[2];
    this.state[2] = this.state[1];
    this.state[1] = s;
    t ^= t << 11;
    t ^= t >>> 8;
    this.state[0] = t ^ s ^ (s >>> 19);
    return (this.state[0] >>> 0) / 0xFFFFFFFF;
  }

  choice(arr) {
    return arr[Math.floor(this.next() * arr.length)];
  }

  coinFlip(probability = 0.5) {
    return this.next() < probability;
  }
}

// ========== ACCENT TRANSFORMS ==========

/**
 * Applies Cockney accent phonetic transformations to text.
 * - Drop initial 'h' sounds
 * - 'th' → 'f' or 'v' (th-fronting)
 * - '-ing' → "-in'"
 * - Glottal stops (t-dropping in certain positions)
 * - Various vowel shifts
 */
function accentify(text) {
  let result = text;

  // Drop initial H in common words (but not ALL words — be selective)
  const hDropWords = /\b(h)(e|is|er|im|ere|alf|ave|ad|as|ow|ello|appy|ard|ouse|ome|ot|urry|onest|appened|appen)/gi;
  result = result.replace(hDropWords, (match, h, rest) => {
    const prefix = h === 'H' ? "'" : "'";
    return prefix + rest;
  });

  // th-fronting: 'th' at start of word → 'f' (for 'think' type) or 'v' (for 'the' type)
  // 'the', 'them', 'they', 'there', 'this', 'that', 'those', 'than', 'though' → v/d sound
  result = result.replace(/\b[Tt]h(e |ey |em |eir |ere |is |at |ose |an |ough)/g, (match) => {
    const isUpper = match[0] === 'T';
    return (isUpper ? 'D' : 'd') + match.slice(2);
  });

  // 'th' in other positions → 'f' (think, three, through, etc.)
  result = result.replace(/\b[Tt]h(ink|ree|rough|ird|ousand|under|ick|in\b|ief|reat|row|umb)/g, (match) => {
    const isUpper = match[0] === 'T';
    return (isUpper ? 'F' : 'f') + match.slice(2);
  });

  // Final 'th' → 'f'
  result = result.replace(/th\b/g, 'f');

  // -ing → -in' (but not for words like 'king', 'ring', 'sing', 'thing', 'bring', 'string')
  result = result.replace(/([a-z]{2,})ing\b/gi, (match, prefix) => {
    // Don't transform short roots where -ing is integral
    const skipWords = ['bring', 'cling', 'fling', 'king', 'ring', 'sing', 'sling', 'spring', 'sting', 'string', 'swing', 'thing', 'wing', 'wring', 'zing', 'during', 'morning', 'evening', 'darling', 'sterling'];
    if (skipWords.includes(match.toLowerCase())) return match;
    return prefix + "in'";
  });

  // 'my' → 'me' in casual speech
  result = result.replace(/\bmy\b/gi, (match) => match[0] === 'M' ? 'Me' : 'me');

  // 'you' → 'ya' sometimes
  result = result.replace(/\byou\b/gi, (match) => {
    if (coinFlip(0.4)) return match[0] === 'Y' ? 'Ya' : 'ya';
    return match;
  });

  // 'going to' → 'gonna'
  result = result.replace(/\bgoing to\b/gi, 'gonna');

  // 'want to' → 'wanna'
  result = result.replace(/\bwant to\b/gi, 'wanna');

  // 'got to' → 'gotta'
  result = result.replace(/\bgot to\b/gi, 'gotta');

  // 'isn't it' → 'innit'
  result = result.replace(/\bisn't it\b/gi, 'innit');

  // 'something' → 'summink' / 'nuffink'
  result = result.replace(/\bsomething\b/gi, (m) => m[0] === 'S' ? 'Summink' : 'summink');
  result = result.replace(/\bnothing\b/gi, (m) => m[0] === 'N' ? 'Nuffink' : 'nuffink');
  result = result.replace(/\banything\b/gi, (m) => m[0] === 'A' ? 'Anyfink' : 'anyfink');

  // 'what' → 'wot'
  result = result.replace(/\bwhat\b/gi, (m) => m[0] === 'W' ? 'Wot' : 'wot');

  // wasn't → weren't / ain't
  result = result.replace(/\bwasn't\b/gi, "weren't");

  // "little" → "li'le"
  result = result.replace(/\blittle\b/gi, (m) => m[0] === 'L' ? "Li'le" : "li'le");

  // "better" → "be'er"
  result = result.replace(/\bbetter\b/gi, (m) => m[0] === 'B' ? "Be'er" : "be'er");

  // "water" → "wa'er"
  result = result.replace(/\bwater\b/gi, (m) => m[0] === 'W' ? "Wa'er" : "wa'er");

  return result;
}

// ========== PHRASE MATCHING ==========

/**
 * Build a sorted list of multi-word dictionary keys for longest-match-first lookup.
 */
function getSortedPhrases() {
  return Object.keys(SLANG_DICTIONARY)
    .filter(k => k.includes(' '))
    .sort((a, b) => b.split(' ').length - a.split(' ').length);
}

const MULTI_WORD_PHRASES = getSortedPhrases();

// ========== CORE TRANSLATION ENGINE ==========

/**
 * Filter slang options by naughty level.
 */
function filterByRating(options, naughtyLevel) {
  if (naughtyLevel === 'all') return options;

  const allowed = {
    'clean': ['clean'],
    'cheeky': ['clean', 'cheeky'],
    'naughty': ['clean', 'cheeky', 'naughty'],
  };

  const allowedRatings = allowed[naughtyLevel] || ['clean', 'cheeky', 'naughty'];
  const filtered = options.filter(o => allowedRatings.includes(o.rating));
  return filtered.length > 0 ? filtered : [options[0]]; // Fallback to first if all filtered out
}

/**
 * Select a slang replacement for a given word.
 */
function selectSlang(word, config, rng = null) {
  const key = word.toLowerCase();
  const options = SLANG_DICTIONARY[key];
  if (!options) return null;

  const filtered = filterByRating(options, config.naughtyLevel);
  const chosen = rng ? rng.choice(filtered) : randomChoice(filtered);

  // Decide full vs short form
  let replacement;
  if (config.mode === 'full') {
    replacement = chosen.slang;
  } else if (config.mode === 'short') {
    replacement = chosen.short;
  } else {
    // mixed: 50/50 full vs short
    replacement = (rng ? rng.coinFlip() : coinFlip()) ? chosen.slang : chosen.short;
  }

  return { replacement, rating: chosen.rating };
}

/**
 * Apply case from original word to replacement.
 */
function applyCase(original, replacement) {
  if (!replacement) return replacement;

  // ALL CAPS
  if (original === original.toUpperCase() && original.length > 1) {
    return replacement.toUpperCase();
  }

  // Title Case (first letter upper)
  if (original[0] === original[0].toUpperCase() && original.slice(1) === original.slice(1).toLowerCase()) {
    return replacement[0].toUpperCase() + replacement.slice(1);
  }

  return replacement;
}

/**
 * Tokenize text into words and delimiters, preserving structure.
 */
function tokenize(text) {
  const tokens = [];
  const regex = /([a-zA-Z''-]+)|([^a-zA-Z''-]+)/g;
  let match;
  while ((match = regex.exec(text)) !== null) {
    tokens.push({
      type: match[1] ? 'word' : 'delimiter',
      value: match[0],
    });
  }
  return tokens;
}

/**
 * Main translation function.
 */
function translate(text, userConfig = {}) {
  const config = { ...DEFAULT_CONFIG, ...userConfig };
  const rng = config.seed !== undefined ? new SeededRandom(config.seed) : null;

  // Step 1: Handle multi-word phrase replacements first
  let processed = text;
  for (const phrase of MULTI_WORD_PHRASES) {
    const regex = new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
    processed = processed.replace(regex, (match) => {
      const result = selectSlang(phrase, config, rng);
      if (!result) return match;
      return config.preserveCase ? applyCase(match, result.replacement) : result.replacement;
    });
  }

  // Step 2: Tokenize and replace individual words
  const tokens = tokenize(processed);
  const translated = [];
  const sentenceEnders = /[.!?]+/;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];

    if (token.type === 'delimiter') {
      translated.push(token.value);

      // Maybe inject a filler after sentence-ending punctuation
      if (config.addFillers && sentenceEnders.test(token.value)) {
        const shouldFill = rng ? rng.coinFlip(config.fillerDensity) : coinFlip(config.fillerDensity);
        if (shouldFill) {
          const filler = rng ? rng.choice(COCKNEY_FILLERS) : randomChoice(COCKNEY_FILLERS);
          // Capitalize filler since it follows a sentence end
          translated.push(' ' + filler.charAt(0).toUpperCase() + filler.slice(1) + '!');
        }
      }
      continue;
    }

    // Try to translate the word
    const result = selectSlang(token.value, config, rng);
    if (result) {
      const replacement = config.preserveCase
        ? applyCase(token.value, result.replacement)
        : result.replacement;
      translated.push(replacement);
    } else {
      translated.push(token.value);
    }
  }

  let output = translated.join('');

  // Step 3: Apply accent transforms
  if (config.accentify) {
    output = accentify(output);
  }

  // Step 4: Add prefix/suffix
  if (config.addPrefix) {
    const prefix = rng ? rng.choice(COCKNEY_PREFIXES) : randomChoice(COCKNEY_PREFIXES);
    output = prefix + ' ' + output;
  }

  if (config.addSuffix) {
    const suffix = rng ? rng.choice(COCKNEY_SUFFIXES) : randomChoice(COCKNEY_SUFFIXES);
    // Remove trailing punctuation before adding suffix
    output = output.replace(/[.!?]+\s*$/, '') + suffix;
  }

  return output;
}

/**
 * Get stats about the dictionary.
 */
function getDictionaryStats() {
  const entries = Object.keys(SLANG_DICTIONARY);
  let totalAlternatives = 0;
  let naughtyCount = 0;
  let cheekyCount = 0;
  let cleanCount = 0;

  for (const key of entries) {
    const options = SLANG_DICTIONARY[key];
    totalAlternatives += options.length;
    for (const opt of options) {
      if (opt.rating === 'naughty') naughtyCount++;
      else if (opt.rating === 'cheeky') cheekyCount++;
      else cleanCount++;
    }
  }

  return {
    totalWords: entries.length,
    totalAlternatives,
    averageAlternatives: (totalAlternatives / entries.length).toFixed(1),
    clean: cleanCount,
    cheeky: cheekyCount,
    naughty: naughtyCount,
  };
}

/**
 * Look up a specific word and return all slang options.
 */
function lookup(word) {
  return SLANG_DICTIONARY[word.toLowerCase()] || null;
}

export { translate, lookup, getDictionaryStats, accentify, DEFAULT_CONFIG };
