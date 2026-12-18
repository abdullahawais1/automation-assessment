import header from '../pages/HeaderPage';
import loginPage from '../pages/LoginPage';
import { uniqueUser } from '../support/helpers';

describe('Authentication & Session Management', () => {
  let user;
  let messages;

  // Create a fresh user through the API before each test
  beforeEach(() => {
    cy.fixture('messages').then((data) => (messages = data));
    cy.fixture('user').then((data) => {
      user = uniqueUser(data);
      cy.createUserByApi(user).its('responseCode').should('eq', 201);
    });
  });

  afterEach(() => {
    cy.deleteUserByApi(user);
  });

  it('TC10 - logs in with valid credentials', () => {
    cy.login(user.email, user.password);
    header.verifyLoggedInAs(user.name);
  });

  it('TC11 - stays logged in after reload', () => {
    cy.login(user.email, user.password);
    header.verifyLoggedInAs(user.name);
    cy.reload();
    header.verifyLoggedInAs(user.name);
  });

  it('TC12 - logs out and ends the session', () => {
    cy.login(user.email, user.password);
    header.verifyLoggedInAs(user.name);
    header.logout();

    cy.location('pathname').should('eq', '/login');
    header.visitHome();
    header.verifyLoggedOut();
  });

  it('TC13 - shows an error for a wrong password', () => {
    cy.login(user.email, user.wrongPassword);
    loginPage.verifyLoginError(messages.invalidLogin);
    header.verifyLoggedOut();
  });
});
