/**
 * Supported output conventions for formatting parsed strings.
 *
 * The convention supplied to a converter determines how `toString` writes the words; it does not restrict
 * the format accepted by `parse`.
 */
export type CaseConvention = 'camel' | 'dot' | 'kebab' | 'pascal' | 'screamingSnake' | 'snake' | 'space';

/**
 * A standard representation of a string, with methods to format its words in each supported convention.
 *
 * Words are stored in lower case, so the original capitalisation and separators cannot be recovered. Use a
 * conversion method to write the words in a new convention.
 *
 * @example
 * ```ts
 * import { camelCase } from '@draconides/case-utils';
 *
 * const parsed = camelCase.parse('HTTPServer2');
 * parsed.words; // ['http', 'server', '2']
 * parsed.toKebab(); // 'http-server-2'
 * parsed.toScreamingSnake(); // 'HTTP_SERVER_2'
 * ```
 */
export interface ParsedCase {
    /** The words parsed from the input, normalised to lower case and exposed as a read-only array. */
    readonly words: readonly string[];

    /**
     * Formats the words as camelCase.
     * @returns The words in camelCase
     */
    toCamel(): string;

    /**
     * Formats the words as PascalCase.
     * @returns The words in PascalCase
     */
    toPascal(): string;

    /**
     * Formats the words as kebab-case.
     * @returns The words in kebab-case
     */
    toKebab(): string;

    /**
     * Formats the words as snake_case.
     * @returns The words in snake_case
     */
    toSnake(): string;

    /**
     * Formats the words as SCREAMING_SNAKE_CASE.
     * @returns The words in SCREAMING_SNAKE_CASE
     */
    toScreamingSnake(): string;

    /**
     * Formats the words as dot.case.
     * @returns The words in dot.case
     */
    toDot(): string;

    /**
     * Formats the words as space-separated words.
     * @returns The words separated by spaces
     */
    toSpace(): string;
}

/**
 * Parses strings into a shared word representation and formats that representation in one convention.
 *
 * Every converter accepts the same input forms. Its convention only controls the output produced by
 * `toString`.
 *
 * @example
 * ```ts
 * import { camelCase, kebabCase } from '@draconides/case-utils';
 *
 * const parsed = camelCase.parse('helloWorld');
 * kebabCase.toString(parsed); // 'hello-world'
 * ```
 */
export interface CaseConverter {
    /**
     * Parses a string into lower-case words and returns the standard representation.
     *
     * Separators, case boundaries, acronyms, and letter-number boundaries are recognised. The input does not
     * need to use this converter's output convention.
     *
     * @param value - The string to parse
     * @returns The parsed words and methods for formatting them in each supported convention
     * @example
     * ```ts
     * import { camelCase } from '@draconides/case-utils';
     *
     * const parsed = camelCase.parse('hello_world');
     * parsed.words; // ['hello', 'world']
     * parsed.toPascal(); // 'HelloWorld'
     * ```
     */
    parse(value: string): ParsedCase;

    /**
     * Formats a parsed value using this converter's convention. The input is not modified.
     *
     * @param value - The parsed value to format
     * @returns The formatted string
     * @example
     * ```ts
     * import { camelCase, kebabCase } from '@draconides/case-utils';
     *
     * const parsed = camelCase.parse('helloWorld');
     * kebabCase.toString(parsed); // 'hello-world'
     * ```
     */
    toString(value: ParsedCase): string;
}
