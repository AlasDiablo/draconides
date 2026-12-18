import { formatWords } from '../engine';
import { parseCase } from '../parsed-case';

import type { CaseConverter } from '../types';

/**
 * Parses strings into the shared word representation and formats them as SCREAMING_SNAKE_CASE.
 *
 * @example
 * ```ts
 * import { screamingSnakeCase } from '@draconides/case-utils';
 *
 * const parsed = screamingSnakeCase.parse('helloWorld');
 * parsed.words; // ['hello', 'world']
 * screamingSnakeCase.toString(parsed); // 'HELLO_WORLD'
 * parsed.toSnake(); // 'hello_world'
 * ```
 */
export const screamingSnakeCase: CaseConverter = {
    parse: parseCase,
    toString: (value) => formatWords(value.words, 'screamingSnake'),
};
