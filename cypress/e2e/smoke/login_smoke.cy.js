import LoginPage from '../../pages/LoginPage';

describe('Login Smoke Test', () => {
  it('allows a valid user to log in', () => {
    cy.login();

    // Update this assertion to match the dashboard URL or landing page in your project.
    cy.url().should('not.include', '/login');
  });

  it('loads the login page with required fields', () => {
    LoginPage.visit();

    cy.get(LoginPage.selectors.emailInput).should('be.visible');
    cy.get(LoginPage.selectors.passwordInput).should('be.visible');
    cy.get(LoginPage.selectors.submitButton).should('be.visible');
  });
});
