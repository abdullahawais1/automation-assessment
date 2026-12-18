class HeaderPage {
  selectors = {
    menuLink: '.shop-menu a',
    loginLink: '.shop-menu a[href="/login"]',
    logoutLink: '.shop-menu a[href="/logout"]',
  };

  visitHome() {
    cy.visit('/');
  }

  openLoginPage() {
    cy.get(this.selectors.loginLink).click();
  }

  logout() {
    cy.get(this.selectors.logoutLink).click();
  }

  verifyLoggedInAs(name) {
    cy.contains(this.selectors.menuLink, 'Logged in as').should('be.visible').and('contain', name);
  }

  verifyLoggedOut() {
    cy.get(this.selectors.loginLink).should('be.visible');
    cy.get(this.selectors.logoutLink).should('not.exist');
  }
}

export default new HeaderPage();
