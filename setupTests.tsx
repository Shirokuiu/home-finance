import { afterAll, afterEach, beforeAll, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

import '@testing-library/jest-dom/vitest';

// Компоненты Ant Design используют эти браузерные API даже при рендеринге в jsdom.
beforeAll(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  vi.stubGlobal('matchMedia', (media: string) => ({
    media,
    matches: false,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

afterAll(() => vi.unstubAllGlobals());

// Очищаем DOM после каждого теста
afterEach(() => {
  cleanup();
});

// Заглушка для SVG-файлов, чтобы Vitest не пытался парсить XML
vi.mock('*.svg', () => ({
  default: 'svg-mock',
}));

// Заглушка для SVG-спрайта, чтобы Vitest не пытался парсить XML
vi.mock('src/assets/sprites/_sprite.svg?react', () => ({
  default: () => <div data-testid="sprite-mock" />,
}));
