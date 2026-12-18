/**
 * Utilities for parsing strings into normalised words and formatting them using common case conventions.
 *
 * Parsing is shared by all converters: it recognises separators, case boundaries, acronyms, and transitions
 * between letters and numbers. The original capitalisation and separators are not retained.
 *
 * @packageDocumentation
 * @example
 * ```ts
 * import { camelCase } from '@draconides/case-utils';
 *
 * const parsed = camelCase.parse('helloWorld');
 * parsed.words; // ['hello', 'world']
 * parsed.toKebab(); // 'hello-world'
 * camelCase.toString(parsed); // 'helloWorld'
 * ```
 */
export { camelCase } from './cases/camel-case';
export { pascalCase } from './cases/pascal-case';
export { kebabCase } from './cases/kebab-case';
export { snakeCase } from './cases/snake-case';
export { screamingSnakeCase } from './cases/screaming-snake-case';
export { dotCase } from './cases/dot-case';
export { spaceCase } from './cases/space-case';
export type { CaseConverter, CaseConvention, ParsedCase } from './types';
