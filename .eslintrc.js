module.exports = {
  root: true,
  env: {
    node: true,
  },
  extends: [
    'plugin:vue/vue3-essential',
    '@vue/airbnb',
  ],
  parserOptions: {
    parser: '@babel/eslint-parser',
  },
  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'linebreak-style': 0,
    'operator-linebreak': 0,
    'import/no-unresolved': 'off',
    'import/extensions': 'off',

    // Choose ONE of these indent options:

    // Option 1: Completely disable indentation checks
    // 'indent': 'off',

    // Option 2: Enforce 2-space indentation (recommended for Vue)
    'indent': ['error', 2, {
      'SwitchCase': 1,      // Indent for case statements in switches
      'ignoredNodes': [     // Ignore indentation in template literals
        'TemplateLiteral'
      ],
      'MemberExpression': 1 // Indent for multi-line property chains
    }],

    // Vue-specific formatting rules
    'vue/html-indent': ['error', 2, {
      'attribute': 1,
      'baseIndent': 1,
      'closeBracket': 0,
      'alignAttributesVertically': true
    }]
  }
};
