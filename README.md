# Gurzu QA Automation Framework

Reusable Cypress QA automation framework for web projects. It follows Page Object Model so test steps stay readable and UI selectors stay easy to maintain.

## Tech Stack

- Cypress
- JavaScript
- Page Object Model
- dotenv for environment variables

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local `.env` file:

   ```bash
   cp .env.example .env
   ```

3. Update `.env` with the target application URL and test credentials:

   ```text
   BASE_URL=https://your-app-url.com
   TEST_EMAIL=qa@example.com
   TEST_PASSWORD=your-password
   ```

## Running Tests

Open Cypress Test Runner:

```bash
npm run cy:open
```

Run all tests in headless mode:

```bash
npm run cy:run
```

Run smoke tests:

```bash
npm run test:smoke
```

Run regression tests:

```bash
npm run test:regression
```

## Folder Usage

- `cypress/e2e/smoke`: Quick checks for critical flows such as login.
- `cypress/e2e/regression`: Deeper tests for existing features and edge cases.
- `cypress/e2e/examples`: Simple examples for QA engineers learning the framework.
- `cypress/fixtures`: Static test data such as users, API payloads, and mock responses.
- `cypress/pages`: Page Object Model classes. Keep selectors and page actions here.
- `cypress/support`: Cypress support files and custom commands.
- `cypress/utils`: Reusable helper functions and test data builders.
- `docs`: Project documentation and QA onboarding guides.
- `reports`: Test report output when reporting tools are added.
- `screenshots`: Cypress screenshots from failed tests or manual captures.

## Best Practices

- Prefer `data-testid` selectors for stable tests.
- Keep selectors inside page files, not inside spec files.
- Keep smoke tests short and focused on business-critical paths.
- Add regression tests for bug fixes and important edge cases.
- Avoid hardcoded secrets. Use `.env` for credentials and project URLs.
- Write test names that describe user behavior, not implementation details.
