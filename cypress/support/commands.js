import LoginPage from '../pages/LoginPage';

// Reusable login command. Tests can call cy.login() instead of repeating UI steps.
Cypress.Commands.add('login', (email = Cypress.env('TEST_EMAIL'), password = Cypress.env('TEST_PASSWORD')) => {
  LoginPage.visit();
  LoginPage.login(email, password);
});

// Use data-testid selectors where possible because they are less brittle than CSS classes.
Cypress.Commands.add('getByTestId', (testId, options) => {
  return cy.get(`[data-testid="${testId}"]`, options);
});

// Useful for checking text while keeping specs readable for beginner QA engineers.
Cypress.Commands.add('shouldContainText', (selector, text) => {
  cy.get(selector).should('be.visible').and('contain.text', text);
});
