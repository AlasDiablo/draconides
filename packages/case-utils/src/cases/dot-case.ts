import { formatWords } from '../engine';
import { parseCase } from '../parsed-case';

import type { CaseConverter } from '../types';

/**
 * Parses strings into the shared word representation and formats them as dot.case.
 *
 * @example
 * ```ts
 * import { dotCase } from '@draconides/case-utils';
 *
 * const parsed = dotCase.parse('helloWorld');
 * parsed.words; // ['hello', 'world']
 * dotCase.toString(parsed); // 'hello.world'
 * parsed.toKebab(); // 'hello-world'
 * ```
 */
export const dotCase: CaseConverter = {
    parse: parseCase,
    toString: (value) => formatWords(value.words, 'dot'),
};
