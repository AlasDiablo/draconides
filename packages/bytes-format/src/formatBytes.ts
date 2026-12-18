import { computing } from '@draconides/unit';

export interface FormatBytesOptions {
    decimals?: number;
    formatter?: (value: number) => string;
    conversion?: 'binary' | 'decimal';
    style?: 'byte' | 'octet';
    unitFormat?: 'full' | 'minimal';
}

const getUnit = (
    conversion: FormatBytesOptions['conversion'],
    style: FormatBytesOptions['style'],
    format: FormatBytesOptions['unitFormat'],
) => {
    if (style === 'byte') {
        if (format === 'full') {
            return conversion === 'binary' ? computing.SizeByteBinaryFull : computing.SizeByteDecimalFull;
        }
        return conversion === 'binary' ? computing.SizeByteBinaryMinimal : computing.SizeByteDecimalMinimal;
    }

    if (format === 'full') {
        return conversion === 'binary' ? computing.SizeOctetBinaryFull : computing.SizeOctetDecimalFull;
    }
    return conversion === 'binary' ? computing.SizeOctetBinaryMinimal : computing.SizeOctetDecimalMinimal;
};

/**
 * Formats a byte value as a readable string.
 */
const formatBytes = (bytes: number, options: FormatBytesOptions = {}) => {
    const {
        decimals = 2,
        formatter = (value) => value.toString(),
        conversion = 'binary',
        style = 'byte',
        unitFormat = 'minimal',
    } = options;
    const unit = getUnit(conversion, style, unitFormat);

    if (bytes === 0) {
        return `0 ${unit[0]}`;
    }

    if (Number.isNaN(bytes)) {
        return `${formatter(bytes)} ${unit[0]}`;
    }

    const kilo = conversion === 'binary' ? 1024 : 1000;
    const numberOfDecimals = Math.min(Math.max(decimals, 0), 100);
    const absoluteBytes = Math.abs(bytes);
    const power = Math.min(Math.max(Math.floor(Math.log(absoluteBytes) / Math.log(kilo)), 0), unit.length - 1);
    const value = parseFloat((absoluteBytes / Math.pow(kilo, power)).toFixed(numberOfDecimals));
    const formattedValue = formatter(value);

    return `${bytes < 0 ? '-' : ''}${formattedValue} ${unit[power]}`;
};

export default formatBytes;
