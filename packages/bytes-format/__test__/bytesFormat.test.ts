import { formatBytes, parseBytes } from '../src';

import { describe, expect, test } from 'vitest';

describe('formatBytes', () => {
    test('formats binary values by default', () => {
        expect(formatBytes(1536)).toBe('1.5 KiB');
    });

    test('formats decimal values and full octet units', () => {
        expect(formatBytes(1500, { conversion: 'decimal' })).toBe('1.5 kB');
        expect(formatBytes(1024, { style: 'octet', unitFormat: 'full' })).toBe('1 Kibioctet');
    });

    test('supports zero, negative, and values beyond the largest unit', () => {
        expect(formatBytes(0)).toBe('0 B');
        expect(formatBytes(Number.NaN)).toBe('NaN B');
        expect(formatBytes(-1536)).toBe('-1.5 KiB');
        expect(formatBytes(Math.pow(1024, 9))).toBe('1024 YiB');
    });
});

describe('parseBytes', () => {
    test('parses binary, decimal, and octet units', () => {
        expect(parseBytes('1.5 KiB')).toBe(1536);
        expect(parseBytes('1.5 kB')).toBe(1500);
        expect(parseBytes('1 Kibioctet')).toBe(1024);
        expect(parseBytes('2 MB')).toBe(2_000_000);
    });

    test('parses values without a unit as bytes and supports negative values', () => {
        expect(parseBytes('42')).toBe(42);
        expect(parseBytes('-1.5 KiB')).toBe(-1536);
    });

    test('returns NaN for invalid values and unknown units', () => {
        expect(parseBytes('not a size')).toBeNaN();
        expect(parseBytes('1 XB')).toBeNaN();
    });
});
