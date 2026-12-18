const { defineConfig } = require('cypress');

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports',
    reportPageTitle: 'Automation Exercise - Test Execution Report',
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
  },
  e2e: {
    baseUrl: 'https://automationexercise.com',
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    video: true,
    retries: { runMode: 1, openMode: 0 },
    // Block ads that cover buttons and slow down the pages
    blockHosts: [
      '*googlesyndication.com',
      '*doubleclick.net',
      '*googletagmanager.com',
      '*googleadservices.com',
      '*google-analytics.com',
      '*adtrafficquality.google',
      '*fundingchoicesmessages.google.com',
    ],
    setupNodeEvents(on) {
      require('cypress-mochawesome-reporter/plugin')(on);
    },
  },
});
