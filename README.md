# Cosmic Randomizer (Modular Edition)

A modular cosmic randomizer built with modern JavaScript (ES modules). Click generators to produce fun outputs, save favorites, and review your history—over a smooth animated starfield background.

## Features

- **Multiple generators** (strategy objects in `generators.js`):
  - 🎲 Lucky Number
  - 💬 Random Quote
  - 🎨 Random Color
  - 🕵️ Mystery Emoji
  - 🧠 Random Fact
  - 🎯 Mood Word
- **History** of recent generations (stored in `localStorage`)
- **Favorites** (star/unstar via the favorites modal)
- **Theme toggle** (dark/light, persisted in `localStorage`)
- **Export (UI)**: guidance for exporting history from the browser console
- **Fast canvas starfield animation** (optimized in `ui.js`)

## Live demo / Run locally

This project is a **static frontend** using **native ES modules**.

### Option A (quickest)
Open `index.html` in a modern browser.

> Note: Some browsers may restrict ES module loading via `file://`. If you see module/CORS errors, use Option B.

### Option B (recommended)
Run a simple static server from the project folder.

Using Python 3:

```bash
python -m http.server 8000
```

Then open:

- http://localhost:8000

## How to use

1. Click a generator button (e.g., **Roll**, **Inspire me**, **Generate**).
2. View recent results in the **History** modal.
3. Add outputs to **Favorites** and review them later.
4. Open **Settings** to see basic stats and manage stored data.
5. Use **Export** for export instructions (see alert text in the UI).

## Data storage

This app uses `localStorage` with these keys (see `config.js`):

- `cosmic.theme`
- `cosmic.clicks`
- `cosmic.history`
- `cosmic.favorites`
- `cosmic.analytics`

## Project structure

- `index.html` - page shell and script entry (`app.js`)
- `css/styles.css` - styling
- `app.js` - app initialization, wiring UI + generators, event handlers
- `config.js` - app constants and seed data
- `generators.js` - generator definitions (output + render strategies)
- `ui.js` - DOM helpers, starfield, and UI widgets
- `services.js` - History/Favorites/Analytics services
- `modal.js` - reusable modal and modal content builders
- `utils.js` - shared helpers (random, DOM, storage, debounce/throttle)

## Browser support

Designed for modern browsers that support:

- ES modules in the browser
- Canvas 2D
- `localStorage`
- `IntersectionObserver` (used by the scroll animation utilities in `ui.js`)

## License

MIT (or your preferred license).
