# LoopQA Demo App - Playwright Test Suite

A data-driven Playwright test suite for the [LoopQA Demo App](https://animated-gingersnap-8cf7f2.netlify.app/), built as part of a technical evaluation.

## Project Structure

```
LoopQA-DemoApp/
├── pages/
│   └── dashboardPage.js       # Page Object Model for the demo app
├── tests/
│   └── dashboardTest.spec.js  # Data-driven test spec
├── testdata/
│   └── dashboardData.json     # Test credentials and test case data
├── playwright.config.js       # Playwright configuration
└── package.json
```

## Prerequisites

- Node.js (v18+)
- npm

## Setup

```bash
npm install
npx playwright install
```

## Running Tests

```bash
npx playwright test
```

To view the HTML report after a run:

```bash
npx playwright show-report
```

## Test Cases

All 6 test cases are driven from `testdata/dashboardData.json`. No code changes are needed to add or modify test scenarios.

| ID   | Project            | Task                           | Column      | Tags                       |
|------|--------------------|--------------------------------|-------------|----------------------------|
| TC01 | Web Application    | Implement user authentication  | To Do       | Feature, High Priority     |
| TC02 | Web Application    | Fix navigation bug             | To Do       | Bug                        |
| TC03 | Web Application    | Design system updates          | In Progress | Design                     |
| TC04 | Mobile Application | Push notification system       | To Do       | Feature                    |
| TC05 | Mobile Application | Offline mode                   | In Progress | Feature, High Priority     |
| TC06 | Mobile Application | App icon design                | Done        | Design                     |

## Architecture

- **Page Object Model** — all locators and interactions are encapsulated in `pages/dashboardPage.js`
- **Data-driven** — test cases are defined in `testdata/dashboardData.json`; the spec iterates over them dynamically via `testCases.forEach`
- **Shared login** — `test.beforeEach` handles navigation and login before every test, keeping test cases focused on assertions

## Configuration

Key settings in `playwright.config.js`:

| Setting     | Value                                          |
|-------------|------------------------------------------------|
| Base URL    | `https://animated-gingersnap-8cf7f2.netlify.app/` |
| Timeout     | 30s                                            |
| Retries     | 1                                              |
| Headless    | true                                           |
| Reporter    | HTML (never auto-opens)                        |
| Screenshots | On failure only                                |
| Video       | Retained on failure                            |
