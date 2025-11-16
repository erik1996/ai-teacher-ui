import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  // ignore built files
  globalIgnores(['dist']),

  // JS & JSX
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      ecmaFeatures: { jsx: true },
      globals: globals.browser,
    },
    extends: [
      js.configs.recommended,
      react.configs.recommended,
      reactHooks.configs['recommended'], // hooks rules
      reactRefresh.configs.vite, // vite-related React refresh rules
    ],
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      // …your other JS tweaks
    },
  },

  // TS & TSX
  {
    files: ['**/*.{ts,tsx}'],
    parser: tsParser,
    parserOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      ecmaFeatures: { jsx: true },
      project: './tsconfig.json',
    },
    plugins: ['react', 'react-hooks', 'react-refresh', '@typescript-eslint'],
    extends: [
      js.configs.recommended,
      react.configs.recommended,
      reactHooks.configs['recommended'],
      reactRefresh.configs.vite,
      tsPlugin.configs.recommended, // @typescript-eslint/recommended
      'prettier', // disable conflicts with Prettier
    ],
    rules: {
      // turn off JS-only rules that TS covers
      'no-unused-vars': 'off',
      // enable TS version
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_' },
      ],
      // your TS-specific tweaks here
      // example:
      '@typescript-eslint/explicit-module-boundary-types': 'off',
    },
    settings: {
      react: { version: 'detect' },
    },
  },
]);
