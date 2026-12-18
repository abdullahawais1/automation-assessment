import header from '../pages/HeaderPage';
import loginPage from '../pages/LoginPage';
import registrationPage from '../pages/RegistrationPage';
import { uniqueUser, decodeForm, parseBody } from '../support/helpers';

describe('Registration & User Lifecycle', () => {
  let user;
  let messages;

  beforeEach(() => {
    cy.fixture('user').then((data) => (user = uniqueUser(data)));
    cy.fixture('messages').then((data) => (messages = data));
  });

  afterEach(() => {
    cy.deleteUserByApi(user);
  });

  it('TC01 - registers a new user and logs in automatically', () => {
    cy.registerUser(user);

    registrationPage.verifyAccountCreated(messages.accountCreated);
    registrationPage.continue();
    header.verifyLoggedInAs(user.name);
  });

  it('TC02 - sends correct data and navigates after a successful response', () => {
    // Both signup steps call POST /signup, each cy.wait('@signup') catches the next one
    cy.intercept('POST', '/signup').as('signup');
    cy.intercept('GET', '/account_created').as('accountCreatedPage');

    cy.registerUser(user);

    cy.wait('@signup').then(({ request, response }) => {
      const payload = decodeForm(request.body);
      expect(payload).to.include(user.name);
      expect(payload).to.include(user.email);
      expect(response.statusCode).to.eq(200);
    });

    cy.wait('@signup').then(({ request, response }) => {
      const payload = decodeForm(request.body);
      expect(payload).to.include(user.password);
      expect(payload).to.include(user.firstName);
      expect(payload).to.include(user.lastName);
      expect(payload).to.include(user.address);
      expect(payload).to.include(user.city);
      expect(payload).to.include(user.mobile);
      // The site redirects (302) to /account_created on success
      expect(response.statusCode).to.be.oneOf([200, 201, 302]);
    });

    cy.wait('@accountCreatedPage').its('response.statusCode').should('eq', 200);
    cy.location('pathname').should('eq', '/account_created');
    registrationPage.verifyAccountCreated(messages.accountCreated);
  });

  it('TC03 - does not navigate when the registration request fails', () => {
    loginPage.visit();
    loginPage.startSignup(user.name, user.email);
    registrationPage.fillForm(user);

    cy.intercept('POST', '/signup', {
      statusCode: 500,
      headers: { 'content-type': 'text/html' },
      body: '<html><body>Server error</body></html>',
    }).as('failedRequest');
    registrationPage.submit();

    cy.wait('@failedRequest').its('response.statusCode').should('eq', 500);
    cy.location('pathname').should('not.eq', '/account_created');
    header.visitHome();
    header.verifyLoggedOut();
  });

  it('TC04 - keeps the session after registration and page reload', () => {
    cy.registerUser(user);
    registrationPage.verifyAccountCreated(messages.accountCreated);
    registrationPage.continue();
    header.verifyLoggedInAs(user.name);

    // This site saves nothing in localStorage, the login session is kept in the sessionid cookie
    cy.window().then((win) => {
      cy.log(`localStorage keys: ${Object.keys(win.localStorage).join(', ') || 'none'}`);
    });
    cy.getCookie('sessionid').should('exist').its('value').should('not.be.empty');

    cy.reload();
    header.verifyLoggedInAs(user.name);
  });

  it('TC05 - shows an error for an already registered email', () => {
    cy.createUserByApi(user).its('responseCode').should('eq', 201);

    loginPage.visit();
    loginPage.startSignup(user.name, user.email);

    loginPage.verifySignupError(messages.emailExists);
    header.verifyLoggedOut();
  });

  it('TC06 - API rejects an already registered email with 400', () => {
    cy.createUserByApi(user).its('responseCode').should('eq', 201);

    // The API always returns HTTP 200, the real status (400) is in responseCode in the body
    cy.createUserByApi(user).then((body) => {
      expect(body.responseCode).to.eq(400);
      expect(body.message).to.eq(messages.apiEmailExists);
    });
  });

  it('TC07 - blocks signup when name and email are empty', () => {
    cy.intercept('POST', '/signup').as('signup');
    loginPage.visit();
    loginPage.submitSignup();

    loginPage.verifySignupNameRequired();
    // Browser validation blocks the form, so no request is sent
    cy.get('@signup.all').should('have.length', 0);
    header.verifyLoggedOut();
  });

  it('TC08 - blocks account creation when required details are empty', () => {
    loginPage.visit();
    loginPage.startSignup(user.name, user.email);
    cy.intercept('POST', '/signup').as('createAccount');
    registrationPage.submit();

    registrationPage.verifyPasswordRequired();
    cy.get('@createAccount.all').should('have.length', 0);
    header.verifyLoggedOut();
  });

  it('TC09 - API rejects a registration without email with 400', () => {
    cy.request({
      method: 'POST',
      url: '/api/createAccount',
      form: true,
      body: { name: user.name, password: user.password },
    }).then((response) => {
      const body = parseBody(response.body);
      expect(body.responseCode).to.eq(400);
      expect(body.message).to.eq(messages.apiEmailMissing);
    });
  });
});
