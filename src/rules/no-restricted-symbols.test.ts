import { run } from 'eslint-vitest-rule-tester';
import { noRestrictedSymbols } from './no-restricted-symbols.js';

run({
  name: 'no-restricted-symbols',
  rule: noRestrictedSymbols,
  valid: [
    {
      code: "const foo = 'bar';\n// English comment\nfunction test() { return 42; }",
      options: [{ pattern: /[\u0400-\u04FF]/u }],
    },
    {
      code: "const foo = 'bar';\n// Comment\nfunction test() { return 42; }",
      options: [{ symbols: 'ЙЦУКЕН', pattern: /[\u0400-\u04FF]/u }],
    },
  ],

  invalid: [
    {
      code: "const foo = 'тест';\n// Кириллический",
      options: [{ pattern: /[\u0400-\u04FF]/u }],
      errors: [{ message: 'Please, use English in the codebase.' }, { message: 'Please, use English in the codebase.' }],
    },
    {
      code: "const foo = 'testЙЦУКЕН';",
      options: [{ symbols: 'ЙЦУКЕН', pattern: /[\u0400-\u04FF]/u }],
      errors: [{ message: 'Please, use English in the codebase.' }],
    },
    {
      code: "const foo = 'привет';\n// мир",
      options: [{ pattern: /[\u0400-\u04FF]/u, message: 'Custom message' }],
      errors: [{ message: 'Custom message' }, { message: 'Custom message' }],
    },
  ],
});
