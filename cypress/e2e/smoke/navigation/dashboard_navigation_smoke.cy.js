import DashboardPage from '../../../pages/DashboardPage';

// Smoke navigation tests confirm that the main authenticated area can be reached.
// Add only high-value navigation checks here so the suite remains fast.
describe('Dashboard Navigation Smoke Test', () => {
  it('shows the main navigation after login', () => {
    cy.login();

    DashboardPage.assertLoaded();
    DashboardPage.assertNavigationVisible();
  });
});
