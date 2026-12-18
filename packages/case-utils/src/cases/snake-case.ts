import { formatWords } from '../engine';
import { parseCase } from '../parsed-case';

import type { CaseConverter } from '../types';

/**
 * Parses strings into the shared word representation and formats them as snake_case.
 *
 * @example
 * ```ts
 * import { snakeCase } from '@draconides/case-utils';
 *
 * const parsed = snakeCase.parse('helloWorld');
 * parsed.words; // ['hello', 'world']
 * snakeCase.toString(parsed); // 'hello_world'
 * parsed.toScreamingSnake(); // 'HELLO_WORLD'
 * ```
 */
export const snakeCase: CaseConverter = {
    parse: parseCase,
    toString: (value) => formatWords(value.words, 'snake'),
};
