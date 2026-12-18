class RegistrationPage {
  selectors = {
    title: { Mr: '#id_gender1', Mrs: '#id_gender2' },
    password: '[data-qa="password"]',
    day: '[data-qa="days"]',
    month: '[data-qa="months"]',
    year: '[data-qa="years"]',
    firstName: '[data-qa="first_name"]',
    lastName: '[data-qa="last_name"]',
    company: '[data-qa="company"]',
    address: '[data-qa="address"]',
    address2: '[data-qa="address2"]',
    country: '[data-qa="country"]',
    state: '[data-qa="state"]',
    city: '[data-qa="city"]',
    zipcode: '[data-qa="zipcode"]',
    mobile: '[data-qa="mobile_number"]',
    createButton: '[data-qa="create-account"]',
    createdMessage: '[data-qa="account-created"]',
    continueButton: '[data-qa="continue-button"]',
  };

  fillForm(user) {
    const s = this.selectors;
    cy.get(s.title[user.title]).check();
    cy.get(s.password).type(user.password);
    cy.get(s.day).select(user.day);
    cy.get(s.month).select(user.month);
    cy.get(s.year).select(user.year);
    cy.get(s.firstName).type(user.firstName);
    cy.get(s.lastName).type(user.lastName);
    cy.get(s.company).type(user.company);
    cy.get(s.address).type(user.address);
    cy.get(s.address2).type(user.address2);
    cy.get(s.country).select(user.country);
    cy.get(s.state).type(user.state);
    cy.get(s.city).type(user.city);
    cy.get(s.zipcode).type(user.zipcode);
    cy.get(s.mobile).type(user.mobile);
  }

  submit() {
    cy.get(this.selectors.createButton).click();
  }

  continue() {
    cy.get(this.selectors.continueButton).click();
  }

  verifyAccountCreated(message) {
    cy.get(this.selectors.createdMessage).should('be.visible').and('contain', message);
  }

  verifyPasswordRequired() {
    cy.get(this.selectors.password).invoke('prop', 'validationMessage').should('not.be.empty');
  }
}

export default new RegistrationPage();
