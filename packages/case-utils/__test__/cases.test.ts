import { camelCase, dotCase, kebabCase, pascalCase, screamingSnakeCase, snakeCase, spaceCase } from '../src';

import { describe, expect, test } from 'vitest';

describe('Case conversion facades', () => {
    test('parses each supported convention into normalized words', () => {
        expect(camelCase.parse('helloWorld').words).toStrictEqual(['hello', 'world']);
        expect(pascalCase.parse('HelloWorld').words).toStrictEqual(['hello', 'world']);
        expect(kebabCase.parse('hello-world').words).toStrictEqual(['hello', 'world']);
        expect(snakeCase.parse('hello_world').words).toStrictEqual(['hello', 'world']);
        expect(screamingSnakeCase.parse('HELLO_WORLD').words).toStrictEqual(['hello', 'world']);
        expect(dotCase.parse('hello.world').words).toStrictEqual(['hello', 'world']);
        expect(spaceCase.parse('hello world').words).toStrictEqual(['hello', 'world']);
    });

    test('writes parsed words in every supported convention', () => {
        const parsed = camelCase.parse('helloWorld');

        expect(camelCase.toString(parsed)).toBe('helloWorld');
        expect(pascalCase.toString(parsed)).toBe('HelloWorld');
        expect(kebabCase.toString(parsed)).toBe('hello-world');
        expect(snakeCase.toString(parsed)).toBe('hello_world');
        expect(screamingSnakeCase.toString(parsed)).toBe('HELLO_WORLD');
        expect(dotCase.toString(parsed)).toBe('hello.world');
        expect(spaceCase.toString(parsed)).toBe('hello world');
    });

    test('supports direct and cross-convention conversion', () => {
        const parsed = camelCase.parse('helloWorld');

        expect(parsed.toKebab()).toBe('hello-world');
        expect(kebabCase.toString(parsed)).toBe('hello-world');
        expect(camelCase.toString(kebabCase.parse('hello-world'))).toBe('helloWorld');
    });
});
