const nextJest = require('next/jest');

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
});

// Add any custom config to be passed to Jest
/** @type {import('jest').Config} */
const customJestConfig = {
  // Add more setup options before each test is run
  setupFilesAfterEnv: ['<rootDir>/setupTests.ts'],
  testEnvironment: 'jest-environment-jsdom',
  // if using TypeScript with a baseUrl set to the root directory then you need the below for alias working
  moduleDirectories: ['node_modules', '<rootDir>/'],
  testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/node_modules/'],
  collectCoverageFrom: [
    './**/*.{js,jsx,ts,tsx}',
    '!./**/*.d.ts',
    '!./**/_app.{js,jsx,ts,tsx}',
    '!./**/_document.{js,jsx,ts,tsx}',
    '!./**/*.config.js',
    '!./**/*.config.ts',
    '!./**/node_modules/**',
  ],
  moduleNameMapper: {
    // Handle module aliases (this will be configured in jsconfig.json or tsconfig.json)
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  transform: {
    // Use babel-jest to transpile tests with the Next.js babel preset
    // https://jestjs.io/docs/configuration#transform-options-object
    '^.+\.(js|jsx|ts|tsx)$': ['babel-jest', { presets: ['next/babel'] }],
  },
};

// createJestConfig is exported this way to ensure that next/jest can load the Next.js configuration, which is async
module.exports = createJestConfig(customJestConfig);
