# eslint-plugin-ban-symbols

An ESLint plugin to restrict specific symbols or patterns in your codebase, useful for enforcing English-only code or banning specific characters.

## Installation

```bash
pnpm add -D eslint-plugin-ban-symbols
```

## Usage

### Flat Config (eslint.config.js)

```javascript
import { banSymbolsPlugin } from 'eslint-plugin-ban-symbols';

export default [
  {
    plugins: {
      'ban-symbols': banSymbolsPlugin.plugin,
    },
    rules: {
      'ban-symbols/no-restricted-symbols': [
        'error',
        {
          pattern: /[\u0400-\u04FF]/u, // Ban Cyrillic symbols
          message: 'Please, use English in the codebase.',
        },
      ],
    },
  },
];
```

### Recommended Config

The plugin provides a recommended configuration that bans Cyrillic symbols by default:

```javascript
import { banSymbolsPlugin } from 'eslint-plugin-ban-symbols';

export default [
  banSymbolsPlugin.configs.recommended,
];
```

*Note: The recommended configuration uses `audienzz` as the plugin prefix.*

## Rules

### [no-restricted-symbols](src/docs/rules/no-restricted-symbols.md)

Restricts non-English symbols or custom patterns in code.

#### Options

- `symbols`: (string) Literal forbidden characters.
- `pattern`: (RegExp) Regular expression pattern to forbid.
- `message`: (string) Custom error message.

## Development

### Scripts

- `pnpm build`: Build the plugin using `smartbundle`.
- `pnpm test`: Run tests using `vitest`.

## License

MIT
