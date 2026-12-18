# Automation Exercise - Cypress 

Cypress tests for https://automationexercise.com using the Page Object Model.

## Requirements

- Node.js 22 or later
- Google Chrome

## Setup

```bash
git clone https://github.com/abdullahawais1/automation-assessment.git
cd automation-assessment
npm install
```

## Run the tests

```bash
npm test              # run all tests in Chrome (headless)
npm run test:headed   # run all tests with the browser visible
npm run cy:open       # open the Cypress app
```

After `npm test`, the HTML report is in `cypress/reports/index.html`.

## Project structure

```
cypress/
  e2e/        test files
  pages/      page objects (Login, Registration, Products, Cart, Header)
  fixtures/   test data and expected messages
  support/    custom commands and helpers
```

## Test coverage

| Spec file | Test cases |
|-----------|------------|
| registration.cy.js | TC01 - TC09 |
| authentication.cy.js | TC10 - TC13 |
| productCart.cy.js | TC14 - TC16 |
| productApi.cy.js | TC17 - TC18 |

## Notes

- A successful signup returns 302 (redirect), so TC02 accepts 302 and then checks that `/account_created` loads with 200.
- The site keeps the login session in the `sessionid` cookie, not in localStorage, so TC04 checks the cookie.
- The site API returns HTTP 200 for every request and puts the real code (400, 405) in `responseCode`, so the API tests check that value.
