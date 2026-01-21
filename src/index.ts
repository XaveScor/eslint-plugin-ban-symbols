import { noRestrictedSymbols } from './rules/no-restricted-symbols.js';
import { ESLint } from 'eslint';

const plugin: ESLint.Plugin = {
  meta: {
    name: 'eslint-plugin-audienzz',
    version: '1.0.0',
  },
  rules: {
    'no-restricted-symbols': noRestrictedSymbols,
  },
};

export const banSymbolsPlugin = {
  plugin,
  configs: {
    recommended: {
      plugins: {
        audienzz: plugin,
      },
      rules: {
        // Cyrillic symbols
        'audienzz/no-restricted-symbols': ['error', { pattern: /[\u0400-\u04FF]/u }],
      },
    },
  },
};
