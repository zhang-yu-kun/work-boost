module.exports = {
  extends: [require.resolve('@umijs/lint/eslint')],
  rules: {
    // 自定义规则
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    'react/display-name': 'off',
  },
};
