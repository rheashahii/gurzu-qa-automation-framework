import DashboardPage from '../../pages/DashboardPage';

// Critical-flow tests connect multiple important steps into one user journey.
// Use this folder for business-critical paths that should work together end to end.
describe('User Login Dashboard Critical Flow', () => {
  it('logs in and reaches the dashboard navigation area', () => {
    cy.login();

    DashboardPage.assertLoaded();
    DashboardPage.assertNavigationVisible();
  });
});
