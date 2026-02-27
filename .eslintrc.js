module.exports = {
  root: true,
  ignorePatterns: [
    '**/test/*',
    '.eslintrc.js',
    '.prettierrc.js',
    '**/*.config.*',
    '**/vite.config.*',
    '**/webpack.config.*',
    '**/node_modules/**',
    '**/dist/**',
    '**/build/**',
  ],
  extends: ['semistandard', 'standard-react'],
  plugins: ['react', 'node', 'prettier'],
  env: {
    browser: true,
    node: true,
    es6: true,
  },
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  settings: {
    react: {
      version: '16.14.0',
    },
    'import/resolver': {
      node: {
        extensions: ['.js', '.jsx'],
      },
    },
  },
  rules: {
    'node/no-deprecated-api': 'off',
    'prettier/prettier': 'warn',
    'react/jsx-uses-react': 'error',
    'react/jsx-uses-vars': 'error'
  },
};
