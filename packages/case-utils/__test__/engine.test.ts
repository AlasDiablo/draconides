import { formatWords, parseWords } from '../src/engine';
import { parseCase } from '../src/parsed-case';

import { describe, expect, test } from 'vitest';

describe('Case conversion engine', () => {
    test('splits camel and Pascal case word boundaries', () => {
        expect(parseWords('helloWorld')).toStrictEqual(['hello', 'world']);
        expect(parseWords('HelloWorld')).toStrictEqual(['hello', 'world']);
    });

    test('splits acronym boundaries', () => {
        expect(parseWords('XMLHttpRequest')).toStrictEqual(['xml', 'http', 'request']);
        expect(parseWords('parseHTTPResponse')).toStrictEqual(['parse', 'http', 'response']);
    });

    test('splits letter and number boundaries', () => {
        expect(parseWords('version2Value')).toStrictEqual(['version', '2', 'value']);
        expect(parseWords('SHA256Hash')).toStrictEqual(['sha', '256', 'hash']);
    });

    test('normalizes repeated separators and empty strings', () => {
        expect(parseWords('__hello---world...again  now__')).toStrictEqual(['hello', 'world', 'again', 'now']);
        expect(parseWords('')).toStrictEqual([]);
        expect(parseWords(' _--. ')).toStrictEqual([]);
    });

    test('formats words in every supported convention', () => {
        const words = ['hello', 'world'];

        expect(formatWords(words, 'camel')).toBe('helloWorld');
        expect(formatWords(words, 'pascal')).toBe('HelloWorld');
        expect(formatWords(words, 'kebab')).toBe('hello-world');
        expect(formatWords(words, 'snake')).toBe('hello_world');
        expect(formatWords(words, 'screamingSnake')).toBe('HELLO_WORLD');
        expect(formatWords(words, 'dot')).toBe('hello.world');
        expect(formatWords(words, 'space')).toBe('hello world');
    });

    test('exposes immutable conversion methods on the standard object', () => {
        const parsed = parseCase('helloWorld');

        expect(parsed.words).toStrictEqual(['hello', 'world']);
        expect(parsed.toCamel()).toBe('helloWorld');
        expect(parsed.toPascal()).toBe('HelloWorld');
        expect(parsed.toKebab()).toBe('hello-world');
        expect(parsed.toSnake()).toBe('hello_world');
        expect(parsed.toScreamingSnake()).toBe('HELLO_WORLD');
        expect(parsed.toDot()).toBe('hello.world');
        expect(parsed.toSpace()).toBe('hello world');
        expect(Object.isFrozen(parsed)).toBe(true);
        expect(Object.isFrozen(parsed.words)).toBe(true);
    });

    test('formats empty parsed words as an empty string', () => {
        const parsed = parseCase('');

        expect(parsed.toCamel()).toBe('');
        expect(parsed.toKebab()).toBe('');
        expect(parsed.toScreamingSnake()).toBe('');
    });
});
