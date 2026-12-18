import { formatWords } from '../engine';
import { parseCase } from '../parsed-case';

import type { CaseConverter } from '../types';

/**
 * Parses strings into the shared word representation and formats them as camelCase.
 *
 * @example
 * ```ts
 * import { camelCase } from '@draconides/case-utils';
 *
 * const parsed = camelCase.parse('hello-world');
 * parsed.words; // ['hello', 'world']
 * camelCase.toString(parsed); // 'helloWorld'
 * parsed.toKebab(); // 'hello-world'
 * ```
 */
export const camelCase: CaseConverter = {
    parse: parseCase,
    toString: (value) => formatWords(value.words, 'camel'),
};
