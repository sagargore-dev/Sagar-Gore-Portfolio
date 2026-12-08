import '@testing-library/jest-dom';

function createMemoryStorage(): Storage {
  let store: Record<string, string> = {};
  return {
    get length() {
      return Object.keys(store).length;
    },
    clear() {
      store = {};
    },
    getItem(key: string) {
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
    },
    key(index: number) {
      return Object.keys(store)[index] ?? null;
    },
    removeItem(key: string) {
      delete store[key];
    },
    setItem(key: string, value: string) {
      store[key] = String(value);
    },
  };
}

if (typeof window !== 'undefined') {
  // Node v25+ exposes a global `localStorage` getter that returns `undefined` without `--localstorage-file`.
  // Provide an in-memory Web Storage polyfill for Vitest/jsdom when missing or incomplete.
  const ensureStorage = (prop: 'localStorage' | 'sessionStorage') => {
    let valid = false;
    try {
      const existing = window[prop];
      valid = Boolean(existing && typeof existing.clear === 'function' && typeof existing.getItem === 'function');
    } catch {
      valid = false;
    }

    if (!valid) {
      const mem = createMemoryStorage();
      Object.defineProperty(window, prop, {
        configurable: true,
        writable: true,
        value: mem,
      });
      Object.defineProperty(globalThis, prop, {
        configurable: true,
        writable: true,
        value: mem,
      });
    }
  };

  ensureStorage('localStorage');
  ensureStorage('sessionStorage');

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });

  if (!('IntersectionObserver' in window)) {
    class MockIntersectionObserver implements IntersectionObserver {
      readonly root: Element | Document | null = null;
      readonly rootMargin: string = '';
      readonly thresholds: ReadonlyArray<number> = [];
      disconnect(): void {}
      observe(): void {}
      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
      unobserve(): void {}
    }
    Object.defineProperty(window, 'IntersectionObserver', {
      writable: true,
      value: MockIntersectionObserver,
    });
  }

  if (!('ResizeObserver' in window)) {
    class MockResizeObserver implements ResizeObserver {
      disconnect(): void {}
      observe(): void {}
      unobserve(): void {}
    }
    Object.defineProperty(window, 'ResizeObserver', {
      writable: true,
      value: MockResizeObserver,
    });
  }

  HTMLCanvasElement.prototype.getContext = (() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;
  window.scrollTo = (() => {}) as unknown as typeof window.scrollTo;
}
