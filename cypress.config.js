const { defineConfig } = require('cypress');
require('dotenv').config();

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL || 'https://example.com',
    specPattern: ['cypress/e2e/**/*.cy.js', 'cypress/api/**/*.cy.js'],
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures',
    screenshotsFolder: 'screenshots',
    videosFolder: 'videos',
    viewportWidth: 1366,
    viewportHeight: 768,
    defaultCommandTimeout: 10000,
    retries: {
      runMode: 1,
      openMode: 0
    },
    env: {
      API_BASE_URL: process.env.API_BASE_URL || process.env.BASE_URL,
      TEST_EMAIL: process.env.TEST_EMAIL,
      TEST_PASSWORD: process.env.TEST_PASSWORD
    },
    setupNodeEvents(on, config) {
      return config;
    }
  }
});
