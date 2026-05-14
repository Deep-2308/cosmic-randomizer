import { dom, throttle } from './utils.js';

/** Builds a single generator card from a generator config */
export function createCard(generator, onAction) {
  const output = dom.create('div', {
    className: `card__output ${generator.outputClass ?? ''}`.trim(),
    textContent: '—',
    role: 'region',
    ariaLive: 'polite',
  });

  const button = dom.create('button', {
    className: 'btn',
    textContent: generator.buttonLabel,
    ariaLabel: `${generator.buttonLabel} - ${generator.title}`,
    onclick: () => onAction(generator, output),
  });

  const title = dom.create('h2', { className: 'card__title', textContent: generator.title });

  const children = [
    title,
    generator.extraElement?.(),
    output,
    button,
  ].filter(Boolean);

  return dom.create('article', { className: 'card' }, ...children);
}

/**
 * Optimized Starfield using requestAnimationFrame
 * Features:
 * - Efficient particle animation
 * - Auto-resize handling
 * - Optional performance mode for low-end devices
 */
export class Starfield {
  constructor(canvas, { count, maxRadius, speed }, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true });
    this.config = { count, maxRadius, speed };
    this.options = {
      performanceMode: false,
      ...options,
    };
    this.stars = [];
    this.animationId = null;
    this.isRunning = false;

    if (!this.ctx) {
      console.error('Failed to get canvas 2D context');
      return;
    }

    this.init();
  }

  init() {
    this.resize();
    this.spawn();
    this.bindEvents();
    this.start();
  }

  bindEvents() {
    const resizeHandler = throttle(() => {
      this.resize();
      this.spawn();
    }, 250);

    window.addEventListener('resize', resizeHandler);
    
    // Pause animation when tab is hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stop();
      } else {
        this.start();
      }
    });
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  spawn() {
    const count = this.options.performanceMode 
      ? Math.floor(this.config.count * 0.6)
      : this.config.count;
    
    this.stars = Array.from({ length: count }, () => ({
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      r: Math.random() * this.config.maxRadius,
      a: Math.random(),
      d: Math.random() * this.config.speed,
    }));
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.loop();
  }

  stop() {
    this.isRunning = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  destroy() {
    this.stop();
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  loop = () => {
    if (!this.isRunning) return;

    const { ctx, canvas, stars } = this;
    
    // Clear with slight fade for motion blur effect
    ctx.fillStyle = 'rgba(15, 12, 41, 0.02)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw stars
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    for (const s of stars) {
      s.a += s.d;
      if (s.a > 1 || s.a < 0) s.d = -s.d;
      
      ctx.globalAlpha = Math.abs(s.a);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    this.animationId = requestAnimationFrame(this.loop);
  };
}

/**
 * ScrollAnimation - Trigger animations on scroll
 */
export class ScrollAnimation {
  constructor(selector, animationClass) {
    this.elements = dom.$$(selector);
    this.animationClass = animationClass;
    this.observer = null;
    this.init();
  }

  init() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add(this.animationClass);
          this.observer.unobserve(entry.target);
        }
      });
    }, options);

    this.elements.forEach(el => this.observer.observe(el));
  }

  destroy() {
    this.observer?.disconnect();
  }
}

/**
 * Parallax effect for interactive elements
 */
export class Parallax {
  constructor(element, strength = 0.5) {
    this.element = element;
    this.strength = strength;
    this.init();
  }

  init() {
    document.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * this.strength;
      const y = (clientY / window.innerHeight - 0.5) * this.strength;
      
      this.element.style.transform = `translate(${x}px, ${y}px)`;
    });
  }
}

/**
 * Loading animation spinner
 */
export function createSpinner() {
  return dom.create('div', {
    className: 'spinner',
    innerHTML: '<div class="spinner__dot"></div><div class="spinner__dot"></div><div class="spinner__dot"></div>',
  });
}

/**
 * Lazy load images
 */
export function lazyLoadImages(selector = 'img[data-src]') {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });

    dom.$$(selector).forEach(img => observer.observe(img));
  } else {
    // Fallback for older browsers
    dom.$$(selector).forEach(img => {
      img.src = img.dataset.src;
    });
  }
}