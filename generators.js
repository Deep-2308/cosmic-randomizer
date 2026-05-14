import { random } from './utils.js';
import { DATA } from './config.js';

/**
 * Each generator is a self-contained strategy:
 *  - id: unique identifier
 *  - title: displayed in card header
 *  - buttonLabel: CTA text
 *  - render(output): updates DOM based on generator output
 *  - generate(): returns a value (sync or Promise)
 */
export const generators = [
  {
    id: 'number',
    title: '🎲 Lucky Number',
    buttonLabel: 'Roll',
    generate: () => random.int(1, 1000),
    render: (out, value) => { out.textContent = `🎯 ${value}`; },
  },
  {
    id: 'quote',
    title: '💬 Random Quote',
    buttonLabel: 'Inspire me',
    generate: () => random.pick(DATA.quotes),
    render: (out, { text, author }) => { out.textContent = `"${text}" — ${author}`; },
  },
  {
    id: 'color',
    title: '🎨 Random Color',
    buttonLabel: 'Generate',
    generate: () => random.hexColor(),
    render: (out, hex) => {
      out.textContent = hex;
      const preview = out.previousElementSibling;
      if (preview?.classList.contains('card__color-preview')) {
        preview.style.background = hex;
      }
    },
    extraElement: () =>
      Object.assign(document.createElement('div'), { className: 'card__color-preview' }),
  },
  {
    id: 'emoji',
    title: '🦄 Mystery Emoji',
    buttonLabel: 'Reveal',
    generate: () => random.pick(DATA.emojis),
    render: (out, emoji) => { out.textContent = emoji; },
    outputClass: 'card__output--large',
  },
  {
    id: 'fact',
    title: '🌍 Random Fact',
    buttonLabel: 'Tell me',
    generate: () => random.pick(DATA.facts),
    render: (out, fact) => { out.textContent = fact; },
  },
  {
    id: 'mood',
    title: '🎵 Mood Word',
    buttonLabel: 'Find vibe',
    generate: () => random.pick(DATA.moods),
    render: (out, mood) => { out.textContent = mood; },
  },
];