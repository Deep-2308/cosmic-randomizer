/**
 * Application configuration & data sources.
 * Keep all "magic values" here for easy maintenance.
 */
export const CONFIG = Object.freeze({
  STARFIELD: { COUNT: 150, MAX_RADIUS: 1.5, SPEED: 0.02 },
  STORAGE_KEYS: {
    THEME: 'cosmic.theme',
    CLICKS: 'cosmic.clicks',
    HISTORY: 'cosmic.history',
    FAVORITES: 'cosmic.favorites',
    ANALYTICS: 'cosmic.analytics',
  },
  ANIMATIONS: {
    FADE_DURATION: 150,
    MODAL_DURATION: 300,
  },
});

export const DATA = Object.freeze({
  quotes: [
    { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
    { text: 'Be the change you wish to see in the world.', author: 'Gandhi' },
    { text: 'Simplicity is the ultimate sophistication.', author: 'Leonardo da Vinci' },
    { text: 'Stay hungry, stay foolish.', author: 'Steve Jobs' },
    { text: 'In the middle of difficulty lies opportunity.', author: 'Einstein' },
  ],
  emojis: ['🚀','🌈','🦄','🎉','🌟','🍕','🐱','🌮','🎸','🏆','🎨','🦋','🌸','⚡','🔥','💎'],
  facts: [
    '🐙 Octopuses have three hearts and blue blood.',
    '🍯 Honey never spoils — 3000-year-old honey is still edible.',
    '🌙 A day on Venus is longer than its year.',
    '🦈 Sharks existed before trees did.',
    '🍌 Bananas are berries, but strawberries aren\'t.',
  ],
  moods: ['Chill 😎','Energetic ⚡','Dreamy 💭','Curious 🔍','Playful 🎈','Focused 🎯'],
});