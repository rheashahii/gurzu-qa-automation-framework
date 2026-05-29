import LoginPage from '../../../pages/LoginPage';
import DashboardPage from '../../../pages/DashboardPage';

// Regression logout tests verify that authenticated sessions end correctly.
// Keep project-specific logout selectors inside DashboardPage.
describe('Logout Regression Test', () => {
  it('allows a logged-in user to log out', () => {
    cy.login();
    DashboardPage.logout();

    // Update this assertion if your app redirects to a different public page.
    cy.url().should('include', '/login');
    cy.get(LoginPage.selectors.emailInput).should('be.visible');
  });
});
