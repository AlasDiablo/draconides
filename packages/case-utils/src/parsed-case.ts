import { formatWords, parseWords } from './engine';

import type { CaseConvention, ParsedCase as ParsedCaseContract } from './types';

/**
 * Creates an immutable standard representation of a parsed case string.
 */
export class StandardCase implements ParsedCaseContract {
    /** The parsed words, normalised to lower case. */
    public readonly words: readonly string[];

    /**
     * Creates a standard case representation from words.
     * @param words - Words to normalise and store
     */
    public constructor(words: readonly string[]) {
        this.words = Object.freeze(words.map((word) => word.toLowerCase()));
        Object.freeze(this);
    }

    /** @returns The words formatted as camelCase */
    public toCamel(): string {
        return this.toConvention('camel');
    }

    /** @returns The words formatted as PascalCase */
    public toPascal(): string {
        return this.toConvention('pascal');
    }

    /** @returns The words formatted as kebab-case */
    public toKebab(): string {
        return this.toConvention('kebab');
    }

    /** @returns The words formatted as snake_case */
    public toSnake(): string {
        return this.toConvention('snake');
    }

    /** @returns The words formatted as SCREAMING_SNAKE_CASE */
    public toScreamingSnake(): string {
        return this.toConvention('screamingSnake');
    }

    /** @returns The words formatted as dot.case */
    public toDot(): string {
        return this.toConvention('dot');
    }

    /** @returns The words formatted as space-separated words */
    public toSpace(): string {
        return this.toConvention('space');
    }

    /**
     * Formats the stored words using the requested convention.
     * @param convention - The target case convention
     * @returns The formatted string
     */
    private toConvention(convention: CaseConvention): string {
        return formatWords(this.words, convention);
    }
}

/**
 * Parses a string into the immutable standard representation.
 * @param value - The string to parse
 * @returns The parsed words and their conversion methods
 */
export const parseCase = (value: string): ParsedCaseContract => {
    return new StandardCase(parseWords(value));
};
