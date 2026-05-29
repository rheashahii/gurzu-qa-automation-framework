import LoginPage from '../../../pages/LoginPage';

// Regression tests cover validations, edge cases, and behavior that must not break.
// Add tests here when a bug is fixed or a feature needs deeper coverage.
describe('Login Validation Regression Test', () => {
  it('shows an error for invalid credentials', () => {
    LoginPage.visit();
    LoginPage.login('invalid-user@example.com', 'wrong-password');

    // Replace the message with the exact validation text used by your application.
    LoginPage.assertErrorMessage('Invalid');
  });

  it('keeps password input masked', () => {
    LoginPage.visit();

    cy.get(LoginPage.selectors.passwordInput).should('have.attr', 'type', 'password');
  });
});
