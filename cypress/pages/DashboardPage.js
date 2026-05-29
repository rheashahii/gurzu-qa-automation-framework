class DashboardPage {
  // Generic selectors that can be updated per project without changing test files.
  selectors = {
    dashboardHeading: '[data-testid="dashboard-heading"], h1, h2',
    navigationMenu: '[data-testid="main-navigation"], nav',
    logoutButton: '[data-testid="logout"], button[type="button"], a[href*="logout"]'
  };

  visit() {
    cy.visit('/dashboard');
  }

  assertLoaded() {
    cy.url().should('not.include', '/login');
    cy.get('body').should('be.visible');
  }

  assertNavigationVisible() {
    cy.get(this.selectors.navigationMenu).should('be.visible');
  }

  logout() {
    cy.get(this.selectors.logoutButton).should('be.visible').click();
  }
}

export default new DashboardPage();
