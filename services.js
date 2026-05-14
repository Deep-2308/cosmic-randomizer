import { storage } from './utils.js';
import { CONFIG } from './config.js';

class HistoryService {
  constructor() {
    this.items = storage.get(CONFIG.STORAGE_KEYS.HISTORY, null) || [];
    this.maxItems = 50;
  }

  add(generatorId, generatorTitle, value) {
    const item = {
      id: generatorId + '_' + Date.now(),
      generatorId: generatorId,
      generatorTitle: generatorTitle,
      value: value,
      timestamp: new Date().toISOString()
    };
    this.items.unshift(item);
    if (this.items.length > this.maxItems) {
      this.items.pop();
    }
    this.persist();
    return item;
  }

  getAll() {
    return this.items;
  }

  clear() {
    this.items = [];
    this.persist();
  }

  persist() {
    storage.set(CONFIG.STORAGE_KEYS.HISTORY, this.items);
  }
}

class FavoritesService {
  constructor() {
    this.items = storage.get(CONFIG.STORAGE_KEYS.FAVORITES, null) || [];
  }

  add(generatorId, generatorTitle, value) {
    const item = {
      id: 'fav_' + Date.now(),
      generatorId: generatorId,
      generatorTitle: generatorTitle,
      value: value,
      addedAt: new Date().toISOString()
    };
    this.items.unshift(item);
    this.persist();
    return item;
  }

  remove(id) {
    for (let i = 0; i < this.items.length; i++) {
      if (this.items[i].id === id) {
        this.items.splice(i, 1);
        break;
      }
    }
    this.persist();
  }

  getAll() {
    return this.items;
  }

  clear() {
    this.items = [];
    this.persist();
  }

  persist() {
    storage.set(CONFIG.STORAGE_KEYS.FAVORITES, this.items);
  }
}

class AnalyticsService {
  constructor() {
    this.stats = storage.get(CONFIG.STORAGE_KEYS.ANALYTICS, null) || {};
  }

  trackGeneration(generatorId, generatorTitle) {
    if (!this.stats[generatorId]) {
      this.stats[generatorId] = {
        title: generatorTitle,
        count: 0,
        lastUsed: null
      };
    }
    this.stats[generatorId].count = this.stats[generatorId].count + 1;
    this.stats[generatorId].lastUsed = new Date().toISOString();
    this.persist();
  }

  clear() {
    this.stats = {};
    this.persist();
  }

  persist() {
    storage.set(CONFIG.STORAGE_KEYS.ANALYTICS, this.stats);
  }
}

class ClipboardService {
  static async copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return { success: true, message: 'Copied!' };
    } catch (e) {
      return { success: false, message: 'Copy failed' };
    }
  }
}

export { HistoryService, FavoritesService, AnalyticsService, ClipboardService };
