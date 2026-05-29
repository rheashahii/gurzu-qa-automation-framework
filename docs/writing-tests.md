# Writing Tests

Use this guide when adding new Cypress tests to the framework.

## Recommended Test Flow

1. Create or update a page object in `cypress/pages`.
2. Add reusable actions to that page object.
3. Add a test file under the correct `cypress/e2e` suite and feature folder.
4. Keep assertions clear and close to the user behavior being tested.

## E2E Folder Structure

```text
cypress/e2e/
├── smoke/
│   ├── auth/
│   │   └── login_smoke.cy.js
│   └── navigation/
│       └── dashboard_navigation_smoke.cy.js
├── regression/
│   └── auth/
│       ├── login_validation_regression.cy.js
│       └── logout_regression.cy.js
├── critical-flows/
│   └── user_login_dashboard_flow.cy.js
└── examples/
```

Use feature folders such as `auth`, `navigation`, `profile`, or `settings` so QA engineers can find related tests quickly.

## Page Object Model

Page objects keep selectors and actions in one file.

Example:

```javascript
class ProfilePage {
  selectors = {
    nameInput: '[data-testid="profile-name"]',
    saveButton: '[data-testid="profile-save"]'
  };

  updateName(name) {
    cy.get(this.selectors.nameInput).clear().type(name);
    cy.get(this.selectors.saveButton).click();
  }
}

export default new ProfilePage();
```

Test files should read like a user workflow:

```javascript
import ProfilePage from '../../pages/ProfilePage';

describe('Profile Regression Test', () => {
  it('updates the profile name', () => {
    cy.login();
    ProfilePage.updateName('QA User');
    cy.contains('Profile updated').should('be.visible');
  });
});
```

## Smoke, Regression, and Critical Flows

Smoke tests:

- Cover critical flows.
- Run quickly.
- Fail fast when the application is not usable.
- Example location: `cypress/e2e/smoke/auth/login_smoke.cy.js`.

Regression tests:

- Cover detailed feature behavior.
- Include validations, error states, and edge cases.
- Should be added when bugs are fixed.
- Example location: `cypress/e2e/regression/auth/login_validation_regression.cy.js`.

Critical-flow tests:

- Cover full business-critical user journeys.
- Combine multiple important actions, such as login and dashboard access.
- Should stay generic and reusable across projects.
- Example location: `cypress/e2e/critical-flows/user_login_dashboard_flow.cy.js`.

## Selector Guidelines

Prefer this:

```javascript
cy.getByTestId('login-submit').click();
```

Or this:

```javascript
cy.get('[data-testid="login-submit"]').click();
```

Avoid fragile selectors:

```javascript
cy.get('.btn.primary.large').click();
```

CSS classes often change for design reasons. Test IDs are intended for automation and are more stable.

## Test Data

- Use `.env` for credentials and URLs.
- Use `cypress/fixtures` for static data.
- Use `cypress/utils` for generated data.
- Do not commit real passwords or production credentials.
