import eslintConfig from "@cic-it-nancy/eslint-config-typescript/strict";
import { defineConfig } from "eslint/config";
import globals from "globals";

export default defineConfig({
    extends: [eslintConfig],
    files: ["**/*.{js,mjs,ts,mts}"],
    languageOptions: {
        ecmaVersion: 2022,
        globals: {
            ...globals.browser,
            ...globals.node,
        },
        parserOptions: {
            project: ["./tsconfig.eslint.json"],
            tsconfigRootDir: import.meta.dirname,
        },
    },
    plugins: {},
    rules: {
        'jsdoc/check-alignment': 1,
        'jsdoc/check-param-names': 1,
        'jsdoc/check-property-names': 1,
        'jsdoc/check-tag-names': 1,
        'jsdoc/check-values': 1,
        'jsdoc/empty-tags': 1,
        'jsdoc/implements-on-classes': 1,
        'jsdoc/multiline-blocks': 1,
        'jsdoc/no-multi-asterisks': 1,
        'jsdoc/require-jsdoc': 1,
        'jsdoc/require-param': 1,
        'jsdoc/require-param-description': 1,
        'jsdoc/require-param-name': 1,
        'jsdoc/require-property': 1,
        'jsdoc/require-property-description': 1,
        'jsdoc/require-property-name': 1,
        'jsdoc/require-returns': 1,
        'jsdoc/require-returns-check': 1,
        'jsdoc/require-returns-description': 1,
        'jsdoc/require-throws': 1,
        'jsdoc/require-yields': 1,
        'jsdoc/require-yields-check': 1,
        'jsdoc/sort-tags': 1,
        'jsdoc/tag-lines': 1,
        'tsdoc/syntax': 'warn',
    },
});
