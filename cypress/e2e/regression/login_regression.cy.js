import LoginPage from '../../pages/LoginPage';

describe('Login Regression Test', () => {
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
