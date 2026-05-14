import { dom } from './utils.js';
import { ClipboardService, ExportService } from './services.js';

/**
 * Modal management - Generic reusable modal system
 */
export class Modal {
  constructor(title, content, options) {
    this.title = title;
    this.content = content;
    this.options = Object.assign({
      closable: true,
      width: '600px',
    }, options);
    this.isOpen = false;
  }

  create() {
    const backdrop = dom.create('div', { className: 'modal-backdrop' });
    const modal = dom.create('div', { className: 'modal', style: 'width: ' + this.options.width });
    
    const header = dom.create('div', { className: 'modal__header' });
    const title = dom.create('h2', { className: 'modal__title', textContent: this.title });
    header.appendChild(title);

    if (this.options.closable) {
      const closeBtn = dom.create('button', {
        className: 'modal__close',
        textContent: String.fromCharCode(10005),
        onclick: () => this.close(),
      });
      closeBtn.setAttribute('aria-label', 'Close modal');
      header.appendChild(closeBtn);
    }

    const body = dom.create('div', { className: 'modal__body' });
    if (typeof this.content === 'string') {
      body.appendChild(document.createTextNode(this.content));
    } else {
      body.appendChild(this.content);
    }

    modal.appendChild(header);
    modal.appendChild(body);

    if (this.options.actions) {
      const footer = dom.create('div', { className: 'modal__footer' });
      this.options.actions.forEach(action => {
        const btn = dom.create('button', {
          className: 'btn ' + (action.className || ''),
          textContent: action.label,
          onclick: () => {
            action.callback();
            this.close();
          },
        });
        footer.appendChild(btn);
      });
      modal.appendChild(footer);
    }

    backdrop.appendChild(modal);
    backdrop.onclick = (e) => {
      if (e.target === backdrop && this.options.closable) {
        this.close();
      }
    };

    this.element = backdrop;
    return backdrop;
  }

  open() {
    if (this.isOpen) return;
    const modal = this.create();
    document.body.appendChild(modal);
    requestAnimationFrame(() => modal.classList.add('modal-backdrop--active'));
    this.isOpen = true;
  }

  close() {
    if (!this.isOpen || !this.element) return;
    this.element.classList.remove('modal-backdrop--active');
    setTimeout(() => {
      if (this.element) this.element.remove();
      this.isOpen = false;
    }, 300);
  }
}

/**
 * Toast Notification
 */
export class Toast {
  static show(message, type, duration) {
    type = type || 'success';
    duration = duration || 3000;
    const toast = dom.create('div', {
      className: 'toast toast--' + type,
      textContent: message,
    });
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('toast--active'));
    setTimeout(() => {
      toast.classList.remove('toast--active');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
}

/**
 * History Modal - Display generation history
 */
export function createHistoryModal(items, onCopy, onAddFavorite) {
  if (items.length === 0) {
    return new Modal('History', 'No generations yet. Start generating!');
  }

  const container = dom.create('div', { className: 'list-container' });
  
  items.forEach(item => {
    const entry = dom.create('div', { className: 'list-item' });
    
    const info = dom.create('div', { className: 'list-item__info' });
    const title = dom.create('div', { className: 'list-item__title', textContent: item.generatorTitle });
    const value = dom.create('div', { className: 'list-item__value', textContent: 
      typeof item.value === 'string' ? item.value : JSON.stringify(item.value) 
    });
    const time = dom.create('div', { className: 'list-item__time', textContent:
      new Date(item.timestamp).toLocaleString()
    });
    info.append(title, value, time);

    const actions = dom.create('div', { className: 'list-item__actions' });
    
    const copyBtn = dom.create('button', {
      className: 'list-item__btn',
      textContent: '📋',
      title: 'Copy',
      onclick: () => onCopy(item.value),
    });
    
    const favBtn = dom.create('button', {
      className: 'list-item__btn',
      textContent: '⭐',
      title: 'Add to favorites',
      onclick: () => onAddFavorite(item),
    });

    actions.append(copyBtn, favBtn);
    entry.append(info, actions);
    container.appendChild(entry);
  });

  return new Modal('Generation History', container, { width: '700px' });
}

/**
 * Favorites Modal - Display saved favorites
 */
export function createFavoritesModal(items, onCopy, onRemove) {
  if (items.length === 0) {
    return new Modal('Favorites', 'No favorites yet. Star something you like!');
  }

  const container = dom.create('div', { className: 'list-container' });
  
  items.forEach(item => {
    const entry = dom.create('div', { className: 'list-item' });
    
    const info = dom.create('div', { className: 'list-item__info' });
    const title = dom.create('div', { className: 'list-item__title', textContent: item.generatorTitle });
    const value = dom.create('div', { className: 'list-item__value', textContent:
      typeof item.value === 'string' ? item.value : JSON.stringify(item.value)
    });
    const time = dom.create('div', { className: 'list-item__time', textContent:
      new Date(item.addedAt).toLocaleString()
    });
    info.append(title, value, time);

    const actions = dom.create('div', { className: 'list-item__actions' });
    
    const copyBtn = dom.create('button', {
      className: 'list-item__btn',
      textContent: '📋',
      title: 'Copy',
      onclick: () => onCopy(item.value),
    });
    
    const removeBtn = dom.create('button', {
      className: 'list-item__btn list-item__btn--danger',
      textContent: '🗑️',
      title: 'Remove',
      onclick: () => { onRemove(item.id); entry.remove(); },
    });

    actions.append(copyBtn, removeBtn);
    entry.append(info, actions);
    container.appendChild(entry);
  });

  return new Modal('Favorites', container, { width: '700px' });
}

/**
 * Settings Modal - Manage app settings
 */
export function createSettingsModal(settings, onThemeChange, onClearHistory, onClearFavorites) {
  const container = dom.create('div', { className: 'settings-form' });

  // Theme setting
  const themeGroup = dom.create('div', { className: 'settings-group' });
  const themeLabel = dom.create('label', { textContent: 'Theme', className: 'settings-label' });
  const themeSelect = dom.create('select', {
    className: 'settings-input',
    onchange: (e) => onThemeChange(e.target.value),
  });
  ['dark', 'light'].forEach(theme => {
    const option = dom.create('option', { value: theme, textContent: theme.toUpperCase() });
    if (settings.theme === theme) option.selected = true;
    themeSelect.appendChild(option);
  });
  themeGroup.append(themeLabel, themeSelect);

  // Stats section
  const statsGroup = dom.create('div', { className: 'settings-group' });
  const statsLabel = dom.create('div', { className: 'settings-label', textContent: 'Stats' });
  const stats = dom.create('div', { className: 'settings-stats' });
  stats.innerHTML = `
    <div>Total Generations: ${settings.totalClicks}</div>
    <div>History Items: ${settings.historyCount}</div>
    <div>Favorites: ${settings.favoritesCount}</div>
  `;
  statsGroup.append(statsLabel, stats);

  // Danger zone
  const dangerGroup = dom.create('div', { className: 'settings-group settings-group--danger' });
  const dangerLabel = dom.create('div', { className: 'settings-label', textContent: 'Data Management' });
  const dangerButtons = dom.create('div', { className: 'settings-danger-actions' });
  
  const clearHistoryBtn = dom.create('button', {
    className: 'btn btn--secondary',
    textContent: 'Clear History',
    onclick: () => {
      if (confirm('Clear all history? This cannot be undone.')) {
        onClearHistory();
      }
    },
  });
  
  const clearFavBtn = dom.create('button', {
    className: 'btn btn--secondary',
    textContent: 'Clear Favorites',
    onclick: () => {
      if (confirm('Clear all favorites? This cannot be undone.')) {
        onClearFavorites();
      }
    },
  });

  dangerButtons.append(clearHistoryBtn, clearFavBtn);
  dangerGroup.append(dangerLabel, dangerButtons);

  container.append(themeGroup, statsGroup, dangerGroup);
  return new Modal('Settings', container, { width: '500px' });
}

/**
 * Export Modal - Choose export format
 */
export function createExportModal(historyItems, favoritesItems) {
  const container = dom.create('div', { className: 'export-options' });

  const optionHistoryJSON = dom.create('div', { className: 'export-option' });
  optionHistoryJSON.innerHTML = '<strong>Export History as JSON</strong><p>Download your complete generation history</p>';
  optionHistoryJSON.onclick = () => {
    ExportService.generateJSON(historyItems, 'cosmic-history.json');
  };

  const optionHistoryCSV = dom.create('div', { className: 'export-option' });
  optionHistoryCSV.innerHTML = '<strong>Export History as CSV</strong><p>Open in Excel or spreadsheets</p>';
  optionHistoryCSV.onclick = () => {
    ExportService.generateCSV(historyItems, 'cosmic-history.csv');
  };

  const optionFavJSON = dom.create('div', { className: 'export-option' });
  optionFavJSON.innerHTML = '<strong>Export Favorites as JSON</strong><p>Backup your favorite results</p>';
  optionFavJSON.onclick = () => {
    ExportService.generateJSON(favoritesItems, 'cosmic-favorites.json');
  };

  container.append(optionHistoryJSON, optionHistoryCSV, optionFavJSON);
  return new Modal('Export Data', container, { width: '600px' });
}

/**
 * Toast Notification
 */
export class Toast {
  static show(message, type = 'success', duration = 3000) {
    const toast = dom.create('div', {
      className: `toast toast--${type}`,
      textContent: message,
    });
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('toast--active'));
    setTimeout(() => {
      toast.classList.remove('toast--active');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
}
