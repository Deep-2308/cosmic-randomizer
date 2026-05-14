/**
 * Pure, reusable helper functions. No side effects.
 * Enhanced with error handling and validation.
 */

export const random = {
  int: (min, max) => {
    if (!Number.isInteger(min) || !Number.isInteger(max)) {
      throw new Error('int() requires integer arguments');
    }
    if (min > max) throw new Error('min must be less than or equal to max');
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  pick: (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) {
      throw new Error('pick() requires a non-empty array');
    }
    return arr[Math.floor(Math.random() * arr.length)];
  },

  hexColor: () => {
    const hex = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, '0')
      .toUpperCase();
    return `#${hex}`;
  },

  shuffle: (arr) => {
    if (!Array.isArray(arr)) throw new Error('shuffle() requires an array');
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  },

  range: (min, max, count = 1) => {
    if (!Number.isInteger(count) || count <= 0) {
      throw new Error('count must be a positive integer');
    }
    const results = [];
    for (let i = 0; i < count; i++) {
      results.push(this.int(min, max));
    }
    return count === 1 ? results[0] : results;
  },
};

export const dom = {
  $: (sel, ctx = document) => {
    if (typeof sel !== 'string') throw new Error('Selector must be a string');
    const result = ctx.querySelector(sel);
    if (!result) console.warn(`Element not found: ${sel}`);
    return result;
  },

  $$: (sel, ctx = document) => {
    if (typeof sel !== 'string') throw new Error('Selector must be a string');
    return [...ctx.querySelectorAll(sel)];
  },

  create: (tag, props = {}, ...children) => {
    if (typeof tag !== 'string') throw new Error('Tag must be a string');
    const el = Object.assign(document.createElement(tag), props);
    children.flat().forEach(c => {
      if (c !== null && c !== undefined) {
        el.append(c instanceof Node ? c : document.createTextNode(c));
      }
    });
    return el;
  },

  remove: (el) => el?.parentNode?.removeChild(el),

  addClass: (el, cls) => el?.classList.add(cls),

  removeClass: (el, cls) => el?.classList.remove(cls),

  toggleClass: (el, cls) => el?.classList.toggle(cls),

  hasClass: (el, cls) => el?.classList.contains(cls) || false,

  attr: (el, name, value = undefined) => {
    if (value === undefined) return el?.getAttribute(name);
    if (el) el.setAttribute(name, value);
  },

  data: (el, key, value = undefined) => {
    if (value === undefined) return el?.dataset[key];
    if (el) el.dataset[key] = value;
  },

  on: (el, event, handler) => el?.addEventListener(event, handler),

  off: (el, event, handler) => el?.removeEventListener(event, handler),
};

export const storage = {
  isAvailable: () => {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  },

  get: (key, fallback = null) => {
    try {
      if (!storage.isAvailable()) return fallback;
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn(`Failed to get key '${key}':`, error);
      return fallback;
    }
  },

  set: (key, value) => {
    try {
      if (!storage.isAvailable()) {
        console.warn('localStorage not available');
        return false;
      }
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Failed to set key '${key}':`, error);
      return false;
    }
  },

  remove: (key) => {
    try {
      if (!storage.isAvailable()) return false;
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Failed to remove key '${key}':`, error);
      return false;
    }
  },

  clear: () => {
    try {
      if (!storage.isAvailable()) return false;
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Failed to clear storage:', error);
      return false;
    }
  },
};

/** Debounce wrapper for high-frequency events */
export const debounce = (fn, ms = 200) => {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), ms);
  };
};

/** Throttle wrapper for limiting function execution */
export const throttle = (fn, ms = 200) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= ms) {
      lastCall = now;
      fn(...args);
    }
  };
};

/** Format utilities */
export const format = {
  bytes: (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  },

  time: (ms) => {
    if (ms < 1000) return `${ms}ms`;
    if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
    return `${(ms / 60000).toFixed(1)}m`;
  },

  date: (iso) => new Date(iso).toLocaleDateString(),

  relative: (iso) => {
    const ms = Date.now() - new Date(iso).getTime();
    const secs = Math.floor(ms / 1000);
    const mins = Math.floor(secs / 60);
    const hours = Math.floor(mins / 60);
    const days = Math.floor(hours / 24);

    if (secs < 60) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  },
};

/** Validation utilities */
export const validate = {
  email: (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
  url: (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },
  hex: (hex) => /^#[0-9A-F]{6}$/i.test(hex),
  range: (value, min, max) => value >= min && value <= max,
};