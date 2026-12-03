import htmlacademy from 'eslint-config-htmlacademy/vanilla';

export default [
  ...htmlacademy,
  {
    rules: {
      '@stylistic/quotes': 'off',
    },
  },
];
