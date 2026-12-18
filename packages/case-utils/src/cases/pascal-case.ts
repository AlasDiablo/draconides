import { formatWords } from '../engine';
import { parseCase } from '../parsed-case';

import type { CaseConverter } from '../types';

/**
 * Parses strings into the shared word representation and formats them as PascalCase.
 *
 * @example
 * ```ts
 * import { pascalCase } from '@draconides/case-utils';
 *
 * const parsed = pascalCase.parse('hello-world');
 * parsed.words; // ['hello', 'world']
 * pascalCase.toString(parsed); // 'HelloWorld'
 * parsed.toCamel(); // 'helloWorld'
 * ```
 */
export const pascalCase: CaseConverter = {
    parse: parseCase,
    toString: (value) => formatWords(value.words, 'pascal'),
};
