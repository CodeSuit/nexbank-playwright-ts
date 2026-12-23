# NexBank – Playwright Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-Automation-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Required-339933?logo=node.js&logoColor=white)
![Testing](https://img.shields.io/badge/Testing-UI%20Automation-blue)

## Project Overview

NexBank Playwright is a browser automation testing project built using **Playwright, TypeScript, and Node.js**.

The purpose of this project is to automate functional testing of the NexBank web application, validate important user workflows, identify application defects, and maintain reusable automation test scripts.

This project is being developed incrementally, with test scenarios added and maintained through Git and GitHub.

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| Playwright Test | Test execution framework |
| Git | Version control |
| GitHub | Source code management |
| VS Code | Development environment |

## Test Coverage

The automation suite is being developed progressively.

Planned testing areas include:

- [x] Homepage validation
- [ ] Login functionality
- [ ] Registration functionality
- [ ] Dashboard validation
- [ ] Navigation testing
- [ ] Form validation
- [ ] Negative test scenarios
- [ ] API testing
- [ ] End-to-end workflows

*Test coverage will be updated as automation scripts are implemented.*

## Prerequisites

Install the following before running the project:

1. Node.js (LTS version)
2. Visual Studio Code
3. Git
4. Playwright
5. GitHub account

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/CodeSuit/nexbank-playwright-ts.git
```

### 2. Navigate to the project

```bash
cd nexbank-playwright-ts
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

## Running Tests

Run all Playwright tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/homepage.spec.ts
```

Open the HTML report:

```bash
npx playwright show-report
```

## Project Structure

The framework structure will evolve as the project develops.

```text
nexbank-playwright-ts/
│
├── tests/
│   ├── homepage.spec.ts
│   ├── login.spec.ts
│   └── registration.spec.ts
│
├── pages/
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   └── RegistrationPage.ts
│
├── test-data/
│
├── utils/
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

Note: This is the intended structure. Adjust it to match the actual folders and files in the repository.

## Automation Design Approach

The framework aims to follow these practices:

- Page Object Model (POM)
- Reusable page methods
- Independent test cases
- Data-driven testing
- Meaningful test descriptions
- Assertions and validations
- Centralized configuration
- Maintainable test code

## Git Workflow

This project uses GitHub for version control.

Daily development workflow:

```bash
git status
git add .
git commit -m "Added homepage test cases"
git push
```

Each development update is committed with a meaningful commit message.

## Reporting

Playwright HTML reports can be generated after test execution.

```bash
npx playwright show-report
```

Reports and test results should not be committed to GitHub unless specifically required.

## Repository

**GitHub:** https://github.com/CodeSuit/nexbank-playwright-ts

## Development Roadmap

- [x] Project repository setup
- [x] Playwright dependency setup
- [ ] Homepage automation
- [ ] Login automation
- [ ] Page Object Model implementation
- [ ] Registration automation
- [ ] Reusable test utilities
- [ ] API automation
- [ ] CI/CD integration using GitHub Actions

## Author

[![Playwright Tests](https://github.com/CodeSuit/nexbank-playwright-ts/actions/workflows/playwright.yml/badge.svg)](https://github.com/CodeSuit/nexbank-playwright-ts/actions/workflows/playwright.yml)

**CodeSuit**

GitHub: https://github.com/CodeSuit

---

*This project is maintained as an ongoing automation testing initiative. Features and test coverage will be updated as development progresses.*
