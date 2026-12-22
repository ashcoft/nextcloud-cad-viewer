module.exports = {
  testEnvironment: 'jsdom',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'vue'],
  transform: {
    '^.+\\.vue$': '@vue/vue3-jest',
    '.+\\.(css|styl|less|sass|scss|svg|png|jpg|ttf|woff|woff2)$': 'jest-transform-stub',
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  transformIgnorePatterns: [
    // @nextcloud/initial-state and @nextcloud/l10n ship ESM-only builds; without
    // transforming them Jest fails with "Must use import to load ES Module".
    // pnpm resolves them through node_modules/.pnpm/<pkg>/node_modules/<pkg>, so
    // the exception has to cover that virtual-store prefix as well.
    String.raw`node_modules/(?!(?:\.pnpm/[^/]+/node_modules/)?(element-plus|@element-plus|@mlightcad|lodash-es|@nextcloud)/)`,
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^.+\\.css$': 'jest-transform-stub',
    '^@mlightcad/cad-viewer$': '<rootDir>/tests/__mocks__/@mlightcad/cad-viewer.js',
    '^element-plus$': '<rootDir>/tests/__mocks__/element-plus.js',
    '^element-plus/dist/index.css$': 'jest-transform-stub',
    '^@nextcloud/router$': '<rootDir>/tests/__mocks__/@nextcloud/router.js',
    '^@nextcloud/l10n$': '<rootDir>/tests/__mocks__/@nextcloud/l10n.js',
    '^@nextcloud/files$': '<rootDir>/tests/__mocks__/@nextcloud/files.js',
    '^@nextcloud/axios$': '<rootDir>/tests/__mocks__/@nextcloud/axios.js',
  },
  // snapshotSerializers removed - jest-serializer-vue is incompatible with Jest 30
  testMatch: [
    '**/tests/unit/**/*.spec.(js|jsx|ts|tsx)',
    '**/tests/unit/**/*.test.(js|jsx|ts|tsx)',
    '**/src/**/*.test.(js|jsx|ts|tsx)',
    '**/__tests__/*.(js|jsx|ts|tsx)',
  ],
  testEnvironmentOptions: {
    url: 'http://localhost/',
  },
  watchPlugins: [
    'jest-watch-typeahead/filename',
    'jest-watch-typeahead/testname',
  ],
  collectCoverageFrom: [
    'src/**/*.{ts,vue}',
    '!src/main.ts',
    '!src/router/index.ts',
    '!src/**/*.test.ts',
    '!**/node_modules/**',
  ],
  globals: {
    OC: {},
    OCA: {},
    t: (app, text) => text,
    n: (app, singular) => singular,
  },
};
