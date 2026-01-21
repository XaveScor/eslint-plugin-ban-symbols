import { type Rule } from 'eslint';

const DEFAULT_MESSAGE = 'Please, use English in the codebase.';

type Match = { index: number; length: number };

export const noRestrictedSymbols: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Restrict non-English symbols in code',
      category: 'Best Practices',
      recommended: false,
    },
    schema: [
      {
        type: 'object',
        properties: {
          symbols: { type: 'string' },
          message: { type: 'string' },
        },
        additionalProperties: true,
      },
    ],
  },

  create(context: Rule.RuleContext) {
    const options = context.options[0] || {};
    const symbols: string = options.symbols || '';
    const pattern: RegExp | null = options.pattern || null;
    const customMessage = options.message || DEFAULT_MESSAGE;

    const sourceCode = context.sourceCode;

    const symbolsRegex = symbols
      ? new RegExp(
          symbols
            .split('')
            .map((char) => {
              const code = char.charCodeAt(0);
              const hex = code.toString(16).toLowerCase();
              return `\\u{${hex.padStart(Math.max(2, hex.length), '0')}}`;
            })
            .join('|'),
          'gu',
        )
      : null;

    const patternRegex = pattern ? new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : pattern.flags + 'g') : null;

    const getAllMatches = (regex: RegExp, text: string) => {
      const matches = new Array<Match>();
      let match;
      while ((match = regex.exec(text)) !== null) {
        matches.push({ index: match.index, length: match[0].length });
        if (match.index === regex.lastIndex) {
          regex.lastIndex++;
        }
      }
      return matches;
    };

    const mergeSequences = (matches: Array<Match>) => {
      if (matches.length === 0) return [];

      matches.sort((a, b) => a.index - b.index);

      const sequences = [];
      let current = { ...matches[0]! };

      for (let i = 1; i < matches.length; i++) {
        const match = matches[i];
        if (!match) continue;

        if (match.index <= current.index + current.length) {
          current.length = Math.max(current.length, match.index + match.length - current.index);
        } else {
          sequences.push(current);
          current = { ...match };
        }
      }
      sequences.push(current);
      return sequences;
    };

    return {
      'Program:exit'() {
        const text = sourceCode.text;

        const symbolsMatches = symbolsRegex ? getAllMatches(symbolsRegex, text) : [];
        const patternMatches = patternRegex ? getAllMatches(patternRegex, text) : [];
        const allMatches = [...symbolsMatches, ...patternMatches];
        const sequences = mergeSequences(allMatches);

        for (const seq of sequences) {
          const loc = sourceCode.getLocFromIndex(seq.index);
          context.report({
            loc,
            message: customMessage,
          });
        }
      },
    };
  },
};
