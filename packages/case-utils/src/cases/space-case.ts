import { formatWords } from '../engine';
import { parseCase } from '../parsed-case';

import type { CaseConverter } from '../types';

/**
 * Parses strings into the shared word representation and formats them as space-separated words.
 *
 * @example
 * ```ts
 * import { spaceCase } from '@draconides/case-utils';
 *
 * const parsed = spaceCase.parse('helloWorld');
 * parsed.words; // ['hello', 'world']
 * spaceCase.toString(parsed); // 'hello world'
 * parsed.toPascal(); // 'HelloWorld'
 * ```
 */
export const spaceCase: CaseConverter = {
    parse: parseCase,
    toString: (value) => formatWords(value.words, 'space'),
};
