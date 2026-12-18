import type { CaseConvention } from './types';

/**
 * Splits a string into normalised words, recognising separators, case boundaries, acronyms, and numbers.
 * @param value - The string to split
 * @returns The normalised words
 */
export const parseWords = (value: string): string[] => {
    return value
        .split(/[\s._-]+/u)
        .filter((segment) => segment.length > 0)
        .flatMap((segment) =>
            segment
                .replace(/([A-Z]+)([A-Z][a-z])/gu, '$1 $2')
                .replace(/([a-z])([A-Z])/gu, '$1 $2')
                .replace(/([A-Za-z])([0-9])/gu, '$1 $2')
                .replace(/([0-9])([A-Za-z])/gu, '$1 $2')
                .split(/\s+/u),
        )
        .map((word) => word.toLowerCase());
};

/**
 * Formats normalised words using the requested case convention.
 * @param words - The normalised words to format
 * @param convention - The target case convention
 * @returns The formatted string
 */
export const formatWords = (words: readonly string[], convention: CaseConvention): string => {
    const normalizedWords = words.map((word) => word.toLowerCase());
    const capitalize = (word: string): string =>
        word.length > 0 ? `${word.charAt(0).toUpperCase()}${word.slice(1)}` : word;

    switch (convention) {
        case 'camel':
            return normalizedWords.map((word, index) => (index === 0 ? word : capitalize(word))).join('');
        case 'pascal':
            return normalizedWords.map(capitalize).join('');
        case 'kebab':
            return normalizedWords.join('-');
        case 'snake':
            return normalizedWords.join('_');
        case 'screamingSnake':
            return normalizedWords.map((word) => word.toUpperCase()).join('_');
        case 'dot':
            return normalizedWords.join('.');
        case 'space':
            return normalizedWords.join(' ');
    }
};
