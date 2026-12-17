import { formatWords } from '../engine';
import { parseCase } from '../parsed-case';

import type { CaseConverter } from '../types';

/**
 * Parses strings into the shared word representation and formats them as kebab-case.
 *
 * @example
 * ```ts
 * import { kebabCase } from '@draconides/case-utils';
 *
 * const parsed = kebabCase.parse('helloWorld');
 * parsed.words; // ['hello', 'world']
 * kebabCase.toString(parsed); // 'hello-world'
 * parsed.toSnake(); // 'hello_world'
 * ```
 */
export const kebabCase: CaseConverter = {
    parse: parseCase,
    toString: (value) => formatWords(value.words, 'kebab'),
};
