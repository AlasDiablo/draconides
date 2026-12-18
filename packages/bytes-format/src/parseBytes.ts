import { computing } from '@draconides/unit';

const units = [
    { values: computing.SizeByteBinaryFull, base: 1024 },
    { values: computing.SizeByteBinaryMinimal, base: 1024 },
    { values: computing.SizeByteDecimalFull, base: 1000 },
    { values: computing.SizeByteDecimalMinimal, base: 1000 },
    { values: computing.SizeOctetBinaryFull, base: 1024 },
    { values: computing.SizeOctetBinaryMinimal, base: 1024 },
    { values: computing.SizeOctetDecimalFull, base: 1000 },
    { values: computing.SizeOctetDecimalMinimal, base: 1000 },
];

const unitMultipliers = new Map<string, number>();

for (const { values, base } of units) {
    values.forEach((unit, power) => {
        const key = unit.toLowerCase();
        if (!unitMultipliers.has(key)) {
            unitMultipliers.set(key, Math.pow(base, power));
        }
    });
}

/**
 * Parses a formatted byte value into a number of bytes.
 * Returns `NaN` when the value or unit is not recognised.
 */
const parseBytes = (formattedBytes: string): number => {
    const match = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*([a-z]+)?$/i.exec(formattedBytes.trim());

    if (!match) {
        return Number.NaN;
    }

    const value = Number(match[1]);
    const multiplier = match[2] ? unitMultipliers.get(match[2].toLowerCase()) : 1;

    if (multiplier === undefined) {
        return Number.NaN;
    }

    return value * multiplier;
};

export default parseBytes;
