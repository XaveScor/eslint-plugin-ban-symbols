# no-restricted-symbols

Restricts non-English symbols in code to enforce English-only codebase.

## Options

- `symbols?: string` - Literal forbidden characters (each character is treated literally).
- `pattern?: RegExp` - Regular expression pattern to forbid.
- `message?: string` - Custom error message (default: "Please, use English in the codebase.").

## Usage in flat config

```js
import audienzzPlugin from './platform/js/eslint/eslint-plugin-audienzz/lib/index.mjs';

export default [
  {
    plugins: {
      audienzz: audienzzPlugin,
    },
    rules: {
      'audienzz/no-restricted-symbols': [
        'error',
        {
          pattern: /[\u0400-\u04FF]/u,
          message: 'Please, use English in the codebase.',
        },
      ],
    },
  },
];
```

## Examples

### Valid (English only)

```js
const foo = 'bar';
function test() {
  return 42;
}
```

### Invalid (Contains Cyrillic)

```js
const foo = 'тест';
// This will report an error for the Cyrillic characters
```

## Notes

- This rule reports **all** matches in a file.
- Use `pattern` with RegExp for broad restrictions (e.g., Cyrillic ranges).
- Use `symbols` for specific literal characters.
