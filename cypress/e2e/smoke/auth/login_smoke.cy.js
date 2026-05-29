import LoginPage from '../../../pages/LoginPage';
import DashboardPage from '../../../pages/DashboardPage';

// Smoke tests verify that the most important application paths are usable.
// Keep them short so they can run on every push and pull request.
describe('Login Smoke Test', () => {
  it('allows a valid user to log in', () => {
    cy.login();

    // Update DashboardPage.assertLoaded() if your project uses a specific dashboard URL.
    DashboardPage.assertLoaded();
  });

  it('loads the login page with required fields', () => {
    LoginPage.visit();

    cy.get(LoginPage.selectors.emailInput).should('be.visible');
    cy.get(LoginPage.selectors.passwordInput).should('be.visible');
    cy.get(LoginPage.selectors.submitButton).should('be.visible');
  });
});
