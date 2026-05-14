import { CONFIG } from './config.js';
import { dom, storage } from './utils.js';
import { generators } from './generators.js';
import { createCard, Starfield } from './ui.js';
import { HistoryService, FavoritesService, AnalyticsService, ClipboardService } from './services.js';

class CosmicApp {
  constructor() {
    this.clickCount = storage.get(CONFIG.STORAGE_KEYS.CLICKS, 0);
    this.theme = storage.get(CONFIG.STORAGE_KEYS.THEME, 'dark');
    
    this.history = new HistoryService();
    this.favorites = new FavoritesService();
    this.analytics = new AnalyticsService();

    this.elements = {
      grid: dom.$('#cardGrid'),
      counter: dom.$('#clickCount'),
      themeBtn: dom.$('#themeToggle'),
      canvas: dom.$('#starfield'),
      historyBtn: dom.$('#historyBtn'),
      favoritesBtn: dom.$('#favoritesBtn'),
      settingsBtn: dom.$('#settingsBtn'),
      exportBtn: dom.$('#exportBtn'),
    };
  }

  init() {
    try {
      this.applyTheme(this.theme);
      this.renderCards();
      this.updateCounter();
      this.bindEvents();
      new Starfield(this.elements.canvas, CONFIG.STARFIELD);
    } catch (error) {
      console.error('App initialization failed:', error);
      alert('Error initializing app: ' + error.message);
    }
  }

  renderCards() {
    const fragment = document.createDocumentFragment();
    generators.forEach(g => fragment.appendChild(createCard(g, this.handleAction)));
    this.elements.grid.appendChild(fragment);
  }

  handleAction = async (generator, output) => {
    try {
      output.classList.add('fade');
      await new Promise(r => setTimeout(r, CONFIG.ANIMATIONS.FADE_DURATION));
      
      const value = await generator.generate();
      generator.render(output, value);
      output.classList.remove('fade');

      this.increment();
      this.history.add(generator.id, generator.title, value);
      this.analytics.trackGeneration(generator.id, generator.title);
    } catch (error) {
      console.error('Generation failed:', error);
      output.textContent = 'Error';
      output.classList.remove('fade');
    }
  };

  increment() {
    this.clickCount++;
    storage.set(CONFIG.STORAGE_KEYS.CLICKS, this.clickCount);
    this.updateCounter();
  }

  updateCounter() {
    this.elements.counter.textContent = this.clickCount.toLocaleString();
  }

  applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    this.elements.themeBtn.textContent = theme === 'dark' ? '🌙' : '☀️';
    storage.set(CONFIG.STORAGE_KEYS.THEME, theme);
  }

  showAlert(message, type) {
    const alert = document.createElement('div');
    alert.className = 'alert alert--' + (type || 'info');
    alert.textContent = message;
    document.body.appendChild(alert);
    setTimeout(() => alert.remove(), 3000);
  }

  showHistoryModal() {
    const items = this.history.getAll();
    if (items.length === 0) {
      this.showAlert('No history yet', 'info');
      return;
    }
    
    let text = 'HISTORY (' + items.length + ' items):\n\n';
    items.slice(0, 10).forEach((item, i) => {
      const val = typeof item.value === 'string' ? item.value : JSON.stringify(item.value);
      text += (i + 1) + '. ' + item.generatorTitle + ': ' + val + '\n';
    });
    
    alert(text);
  }

  showFavoritesModal() {
    const items = this.favorites.getAll();
    if (items.length === 0) {
      this.showAlert('No favorites yet', 'info');
      return;
    }
    
    let text = 'FAVORITES (' + items.length + ' items):\n\n';
    items.slice(0, 10).forEach((item, i) => {
      const val = typeof item.value === 'string' ? item.value : JSON.stringify(item.value);
      text += (i + 1) + '. ' + item.generatorTitle + ': ' + val + '\n';
    });
    
    alert(text);
  }

  showSettingsModal() {
    const stats = [
      'SETTINGS',
      '',
      'Theme: ' + this.theme,
      'Total Generations: ' + this.clickCount,
      'History Items: ' + this.history.getAll().length,
      'Favorites: ' + this.favorites.getAll().length,
      '',
      'Note: Use browser console to clear data if needed.'
    ].join('\n');
    
    alert(stats);
  }

  showExportModal() {
    alert('Export feature: History items can be accessed in browser console.\nType in console: window.app.history.getAll()');
  }

  bindEvents() {
    this.elements.themeBtn.addEventListener('click', () => {
      this.theme = this.theme === 'dark' ? 'light' : 'dark';
      this.applyTheme(this.theme);
    });

    if (this.elements.historyBtn) {
      this.elements.historyBtn.addEventListener('click', () => this.showHistoryModal());
    }
    if (this.elements.favoritesBtn) {
      this.elements.favoritesBtn.addEventListener('click', () => this.showFavoritesModal());
    }
    if (this.elements.settingsBtn) {
      this.elements.settingsBtn.addEventListener('click', () => this.showSettingsModal());
    }
    if (this.elements.exportBtn) {
      this.elements.exportBtn.addEventListener('click', () => this.showExportModal());
    }
  }
}

// Expose app instance globally for debugging
window.app = null;

document.addEventListener('DOMContentLoaded', () => {
  window.app = new CosmicApp();
  window.app.init();
});