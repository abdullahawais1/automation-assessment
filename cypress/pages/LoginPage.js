class LoginPage {
  selectors = {
    loginForm: 'form[action="/login"]',
    loginEmail: '[data-qa="login-email"]',
    loginPassword: '[data-qa="login-password"]',
    loginButton: '[data-qa="login-button"]',
    signupForm: 'form[action="/signup"]',
    signupName: '[data-qa="signup-name"]',
    signupEmail: '[data-qa="signup-email"]',
    signupButton: '[data-qa="signup-button"]',
  };

  visit() {
    cy.visit('/login');
  }

  login(email, password) {
    cy.get(this.selectors.loginEmail).type(email);
    cy.get(this.selectors.loginPassword).type(password);
    cy.get(this.selectors.loginButton).click();
  }

  startSignup(name, email) {
    cy.get(this.selectors.signupName).type(name);
    cy.get(this.selectors.signupEmail).type(email);
    this.submitSignup();
  }

  submitSignup() {
    cy.get(this.selectors.signupButton).click();
  }

  verifyLoginError(message) {
    cy.get(this.selectors.loginForm).should('contain', message);
  }

  verifySignupError(message) {
    cy.get(this.selectors.signupForm).should('contain', message);
  }

  // Browser validation message for an empty required field
  verifySignupNameRequired() {
    cy.get(this.selectors.signupName).invoke('prop', 'validationMessage').should('not.be.empty');
  }
}

export default new LoginPage();
