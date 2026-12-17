const js = require('@eslint/js');
const promise = require('eslint-plugin-promise');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  promise.configs['flat/recommended'],
  { languageOptions: { sourceType: 'commonjs', globals: globals.node } }
];
