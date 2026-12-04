module.exports = {
  root: true,
  env: { browser: true, node: true, es2022: true },
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  extends: ['eslint:recommended'],
  ignorePatterns: [
    '**/dist/**',
    '**/node_modules/**',
    '**/unpackage/**',
    '**/.temp/**',
    '**/.vite/**',
    '**/*.min.js'
  ],
  rules: {
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    'no-console': 'off'
  },
  overrides: [
    {
      files: ['apps/admin/**/*.vue', 'apps/h5/**/*.vue', 'apps/mini-uni/**/*.vue', 'packages/lowcode/**/*.vue'],
      parser: 'vue-eslint-parser',
      extends: ['plugin:vue/vue3-essential'],
      globals: { uni: 'readonly' },
      rules: { 'vue/multi-word-component-names': 'off' }
    },
    {
      files: ['apps/admin-webpack-vue2/**/*.vue'],
      parser: 'vue-eslint-parser',
      extends: ['plugin:vue/essential'],
      rules: { 'vue/multi-word-component-names': 'off' }
    },
    {
      files: ['apps/mini-uni/**/*.js'],
      globals: { uni: 'readonly' }
    },
    {
      files: ['**/*.jsx', 'apps/admin-webpack-react/src/**/*.js'],
      parserOptions: { ecmaFeatures: { jsx: true } },
      extends: ['plugin:react/recommended', 'plugin:react-hooks/recommended'],
      settings: { react: { version: 'detect' } },
      rules: {
        'react/prop-types': 'off',
        'react/react-in-jsx-scope': 'off',
        'react/jsx-uses-react': 'off'
      }
    }
  ]
}
