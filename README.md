# Cockney Rhymin' Slang Translator

A pure client-side Cockney rhyming slang translator. No APIs, no LLMs, no server required. All translation happens in the browser using a hand-crafted dictionary with 150+ words and 400+ slang alternatives.

## Features

- **Massive Dictionary**: 150+ words with multiple rhyming slang alternatives each (400+ total), so translations stay fresh
- **Multiple Modes**: Full rhyme ("trouble and strife"), abbreviated ("trouble"), or random mix
- **Naughtiness Filter**: Clean, Cheeky, Naughty, or All — includes proper R-rated Cockney
- **Cockney Accent Engine**: Drops H's, th-fronting, glottal stops, -ing → -in', and more
- **Random Fillers**: Sprinkles in authentic Cockney expressions ("blimey", "cor", "innit")
- **Dictionary Browser**: Search and explore the full slang database
- **Re-roll**: Same text, different slang — thanks to randomized selection
- **Zero Dependencies**: Pure vanilla HTML/CSS/JS — no build step, no npm
- **Fully Static**: Deploy to GitHub Pages, Netlify, or any static host for free

## Quick Start

```bash
# Just open it
open index.html

# Or serve it locally
python3 -m http.server 8000
# Then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to Settings → Pages → Source → Deploy from branch (main)
3. Your site is live at `https://yourusername.github.io/cockney-translator/`

## Deploy to Netlify

1. Push to GitHub (or drag the folder into Netlify's deploy UI)
2. Done. Netlify auto-detects static sites.

## Project Structure

```
cockney-translator/
├── index.html          # Main app (UI + logic)
├── src/
│   ├── dictionary.js   # The slang dictionary (150+ words, 400+ alternatives)
│   └── engine.js       # Translation engine (matching, accent, randomization)
└── README.md
```

## How It Works

1. **Phrase Matching**: Multi-word phrases are matched first (longest match wins)
2. **Word-by-Word**: Each remaining word is looked up in the dictionary
3. **Random Selection**: When multiple slang alternatives exist, one is chosen randomly
4. **Accent Transform**: Cockney phonetic rules are applied (h-dropping, th-fronting, etc.)
5. **Filler Injection**: Random Cockney expressions are sprinkled in between sentences

## License

MIT — do what you like with it, mate.
