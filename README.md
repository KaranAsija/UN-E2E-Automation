# Universal Notifier – Test Automation (Playwright)

## Overview

This repository contains **UI and API automation tests** for the **Universal Notifier** application using **Playwright with TypeScript**.

The framework follows a structured and scalable approach using the **Page Object Model (POM)** for UI testing and a modular service-based design for API validation.

---

## Tech Stack

- Playwright
- TypeScript
- Page Object Model (POM)
- API schema validation support

---

## Project Structure
```bash
pages/              # Page Object classes (UI automation)
schemas/            # JSON schemas for API validation
services/           # API service helpers
test-data/
├── api/            # API test data
└── ui/             # UI test data
tests/              # UI and API test specifications
types/              # TypeScript interfaces/types
utils/              # Helper utilities
global-setup.ts     # Global test setup configuration
playwright.config.ts
```

## Installation
npm install

npx playwright install

### Run Tests

Run all tests:

npx playwright test

### Run in headed mode:

npx playwright test --headed

### View report:

npx playwright show-report

--- 

## Parallel Execution Note

Tests are configured with:

workers: 1

This is intentional.

The application currently does not support multiple simultaneous login sessions using the same credentials. Running tests in parallel causes one session to log out the other, leading to unstable execution.

To ensure reliable test results, tests are executed serially. Parallel execution can be enabled later once multiple test users or session isolation is supported.