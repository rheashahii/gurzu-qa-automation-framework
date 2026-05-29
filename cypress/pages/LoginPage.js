class LoginPage {
  // Keep selectors in one place so UI changes are easier to maintain.
  selectors = {
    emailInput: '[data-testid="email"], input[name="email"], input[type="email"]',
    passwordInput: '[data-testid="password"], input[name="password"], input[type="password"]',
    submitButton: '[data-testid="login-submit"], button[type="submit"]',
    errorMessage: '[data-testid="login-error"], .error, .alert-error'
  };

  visit() {
    cy.visit('/login');
  }

  enterEmail(email) {
    cy.get(this.selectors.emailInput).clear().type(email);
  }

  enterPassword(password) {
    cy.get(this.selectors.passwordInput).clear().type(password, { log: false });
  }

  submit() {
    cy.get(this.selectors.submitButton).click();
  }

  login(email, password) {
    this.enterEmail(email);
    this.enterPassword(password);
    this.submit();
  }

  assertErrorMessage(message) {
    cy.get(this.selectors.errorMessage).should('be.visible').and('contain.text', message);
  }
}

export default new LoginPage();
