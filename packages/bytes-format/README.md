![npm](https://img.shields.io/npm/dw/@draconides/bytes-format)
![npm](https://img.shields.io/npm/dt/@draconides/bytes-format)
![GitHub issues by-label](https://img.shields.io/github/issues/AlasDiablo/draconides/@draconides/bytes-format)
![NPM](https://img.shields.io/npm/l/@draconides/bytes-format?color=%234c1)
![npm (scoped)](https://img.shields.io/npm/v/@draconides/bytes-format)

# Draconides Bytes Format

This package formats byte values as readable strings and parses those strings back into numbers of bytes.

## Installation

```bash
npm install --save @draconides/bytes-format
```

## Usage

```ts
import {formatBytes, parseBytes} from '@draconides/bytes-format';

formatBytes(1536); // "1.5 KiB"
parseBytes('1.5 KiB'); // 1536
```

`parseBytes` supports the byte and octet unit labels produced by `formatBytes` and returns `NaN` for unrecognised values
or units.
