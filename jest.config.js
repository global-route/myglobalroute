module.exports = {
  testEnvironment: 'node',
  testPathIgnorePatterns: [
    '/node_modules/',
    '/tests/e2e/'  // E2E browser tests require Puppeteer - run separately via test:e2e:browser
  ],
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/js/vendor/**'
  ],
  coverageDirectory: 'coverage',
  verbose: true
};
