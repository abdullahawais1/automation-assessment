import 'cypress-mochawesome-reporter/register';
import './commands';

// Ignore errors thrown by the site's ad scripts
Cypress.on('uncaught:exception', (err) => !err.message.includes('Script error'));
