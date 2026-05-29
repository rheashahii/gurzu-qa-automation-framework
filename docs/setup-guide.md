# Setup Guide

This guide helps QA engineers install and run the framework locally.

## Prerequisites

- Node.js 18 or higher
- npm
- Access to the web application under test
- Test user credentials

## Installation

Install project dependencies:

```bash
npm install
```

Create your local environment file:

```bash
cp .env.example .env
```

Update `.env`:

```text
BASE_URL=https://your-application-url.com
TEST_EMAIL=qa-user@example.com
TEST_PASSWORD=your-password
```

## Cypress Configuration

The main Cypress configuration is in `cypress.config.js`.

Important settings:

- `baseUrl`: Loaded from `BASE_URL` in `.env`.
- `specPattern`: Looks for tests under `cypress/e2e`.
- `supportFile`: Loads custom commands from `cypress/support/e2e.js`.
- `screenshotsFolder`: Stores screenshots in `screenshots`.
- `videosFolder`: Stores videos in `videos`.

## Run Tests

Interactive mode:

```bash
npm run cy:open
```

Headless mode:

```bash
npm run cy:run
```

Smoke suite:

```bash
npm run test:smoke
```

Regression suite:

```bash
npm run test:regression
```

## First Project Setup Checklist

- Update `BASE_URL` in `.env`.
- Update `TEST_EMAIL` and `TEST_PASSWORD`.
- Update selectors in `cypress/pages/LoginPage.js`.
- Update expected messages and URLs in the sample tests.
- Add new page objects for each page or feature.
