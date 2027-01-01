# NexBank – Playwright Automation Testing

![Playwright](https://img.shields.io/badge/Playwright-Automation-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Required-339933?logo=node.js&logoColor=white)
![Testing](https://img.shields.io/badge/Testing-UI%20Automation-blue)

## Project Overview

NexBank Playwright is a browser automation testing project developed using **Playwright, TypeScript, and Node.js**.

The project focuses on automating functional testing of the NexBank banking application, validating end-to-end banking workflows, identifying application defects, and verifying application behaviour.

Test scenarios are being developed incrementally as different banking modules are covered.

## Application Under Test

| Detail | Information |
|---|---|
| Application | NexBank |
| Application URL | https://mynex.runasp.net/ |
| Application Source | https://github.com/CodeSuit/NexBank |
| Automation Repository | https://github.com/CodeSuit/nexbank-playwright-ts |

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| Playwright Test | Test execution and assertions |
| Git | Version control |
| GitHub | Source code management |
| VS Code | Development environment |

## Application Modules and Test Coverage

The following modules are identified in the NexBank application source. Automated test coverage will be added progressively.

### 1. Public Website

- Homepage availability
- Page title and logo validation
- Navigation links
- About page
- Contact page
- Access your account navigation
- Branch information
- Responsive layout
- Mobile navigation
- Button and link accessibility
- Cross-browser compatibility

### 2. Authentication and User Access

- Customer login
- Staff login
- Administrator login
- CEO login
- Valid login credentials
- Invalid login credentials
- Required-field validation
- Forgot password
- Change password
- Logout
- Session handling
- Role-based access
- Unauthorized page access
- Access-denied handling

### 3. Customer Dashboard

- Customer dashboard availability
- Dashboard navigation
- Customer account summary
- Customer profile
- Notifications
- Service requests
- Account-related information

### 4. Customer Account Management

- View customer accounts
- Account number validation
- Account type validation
- Account status validation
- Current balance verification
- Available balance verification
- Branch and IFSC information
- Account details
- Transaction history
- Account statements
- Passbook navigation

### 5. Customer Beneficiary Management

- View beneficiary list
- Add new beneficiary
- Enter beneficiary name
- Enter destination account number
- Enter nickname
- Enter bank name
- Enter IFSC code
- Validate beneficiary information
- Verify beneficiary status
- Remove beneficiary
- Verify updated beneficiary list

### 6. Internal Fund Transfer

- Select source account
- Enter destination account number
- Enter transfer amount
- Enter transaction narration
- Validate required fields
- Validate invalid transfer amounts
- Validate source and destination accounts
- Check available balance
- Submit transfer request
- Confirm transfer submission
- Verify transaction reference
- Verify transfer status
- Handle insufficient balance
- Handle approval-required transfers
- Validate duplicate submission and idempotency
- Verify transaction history

### 7. Loan Management

**Customer activities:**

- View available loan products
- Select loan product
- Enter requested amount
- Enter loan tenure
- Enter loan purpose
- Calculate estimated EMI
- Validate EMI calculation
- Submit loan application
- View loan applications
- Verify application status
- View active loans
- View loan details
- View repayment schedule

**Employee activities:**

- View pending loan applications
- Review customer loan applications
- Verify requested loan amount and tenure
- Approve loan application
- Reject loan application
- Verify loan disbursement
- Verify repayment schedule generation

### 8. Branch Employee Operations

**Customer account opening:**

- Access branch manager account-opening page
- Enter customer personal information
- Enter contact information
- Enter customer address
- Select branch
- Enter opening deposit
- Select KYC document type
- Enter document number
- Upload KYC document
- Validate permitted file formats
- Validate file size
- Submit pending KYC application
- Verify application status

**Account and transaction operations:**

- Employee dashboard
- View customers
- View customer information
- Account approval queue
- Review pending account applications
- Cash deposit
- Account lookup before deposit
- Cash withdrawal
- Account lookup before withdrawal
- Available-balance validation
- Employee transaction history
- Passbook-related operations

### 9. Branch and Regional Management

- Branch dashboard
- Branch-level information
- Branch operations
- Regional dashboard
- Regional-level information
- Role-based dashboard access
- Navigation between permitted modules

### 10. Administration

- Administrator dashboard
- User management
- Create and manage user records
- Role management
- Department management
- Branch management
- Application settings
- Audit log viewing
- Role and permission validation
- Restricted access validation

### 11. Executive Management

- CEO dashboard
- COO dashboard
- CFO reports
- Compliance dashboard
- Risk dashboard
- Executive audit dashboard
- Executive-level navigation
- Role-based access restrictions

### 12. Customer Service and Complaints

- Customer service requests
- Customer notifications
- Employee complaint management
- Complaint listing
- Complaint details
- Complaint status validation
- Access permissions

### 13. API Testing

The NexBank application also contains separate Web API controllers for authentication, account information, and fund transfers.

Planned API validation includes:

- Authentication API
- Login request validation
- Successful and unsuccessful login responses
- Account listing
- Account detail retrieval
- Account transaction history
- Internal fund transfer
- Required request-field validation
- Unauthorized responses
- Forbidden responses
- Insufficient-balance responses
- Business-rule validation
- Transfer reference validation

## Important Testing Considerations

- NexBank is a demo/learning banking application. Automated testing must use synthetic customer data and simulated funds.
- Do not perform automated financial operations against real customer accounts or production data.
- Verify account balances and transaction records after banking operations wherever database or API validation is available.
- Test approval workflows using controlled accounts and test users.
- Test KYC document uploads using synthetic documents only.
- Keep credentials, tokens, and sensitive test data outside source control.
- A page being present does not prove that the complete business workflow is functional.
- The current API source identifies some authentication and user-header behaviour as demo-only. These must not be represented as production-grade security.

## Test Case Management

Test cases are assigned unique IDs to simplify execution, defect reporting, and tracking.

<<<<<<< HEAD
-**HomePage Test Cases:** [documentationdata/HomePageTestCases.md](./documentationdata/HomePageTestCases.md) 
=======
- **HomePage Test Cases:** documentationdata/HomePageTestCases.md

>>>>>>> 8ae056315f34e30c14550cac0b89ca7d37c236d2

Suggested identifiers for additional modules:

| Prefix | Module |
|---|---|
| HOME | Homepage |
| AUTH | Authentication |
| CUST | Customer dashboard and profile |
| ACCT | Account management |
| BEN | Beneficiary management |
| XFER | Fund transfers |
| LOAN | Loan management |
| EMP | Employee operations |
| BRANCH | Branch management |
| REG | Regional management |
| ADMIN | Administration |
| EXEC | Executive management |
| SERVICE | Customer service |
| API | API testing |

These additional identifiers will be assigned as their test cases are created.

## Prerequisites

Install the following:

1. Node.js (LTS version)
2. Visual Studio Code
3. Git
4. Project dependencies
5. Playwright browsers

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/CodeSuit/nexbank-playwright-ts.git
```

### 2. Navigate to the project directory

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

Run all test cases:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/homepagetest.spec.ts
```

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

Run tests in Firefox:

```bash
npx playwright test --project=firefox
```

Run tests in WebKit:

```bash
npx playwright test --project=webkit
```

Open the HTML report:

```bash
npx playwright show-report
```

## Test Environment and Data

- Execute tests against the intended test environment.
- Use separate synthetic users for customer, employee, branch, and administrator roles.
- Keep test credentials outside source control.
- Use controlled test data for account opening, transfers, deposits, withdrawals, and loan applications.
- Isolate or reset test data when required.
- Avoid real customer information and real banking transactions.

## Reporting and Defect Tracking

Playwright reports provide execution results, passed tests, failed tests, execution duration, and error details.

Application defects and automation issues are tracked through GitHub Issues.

A defect report should contain:

- Issue title
- Test case ID
- Application environment
- Browser
- Steps to reproduce
- Expected result
- Actual result
- Error message or screenshot
- Resolution status

Generated reports should not be committed unless specifically required.

## Git Workflow

```bash
git status
git add .
git commit -m "Add NexBank banking test cases"
git push
```

Use meaningful commit messages for each development update.

## Repository Links

- **Playwright Automation:** https://github.com/CodeSuit/nexbank-playwright-ts
- **NexBank Application:** https://github.com/CodeSuit/NexBank
- **Application URL:** https://mynex.runasp.net/

## Development Progress

- [x] Automation repository setup
- [x] Playwright dependency setup
- [x] TypeScript configuration
- [x] Homepage automation started
- [x] Initial cross-browser execution
- [ ] Complete homepage coverage
- [ ] Customer authentication
- [ ] Staff and administrator authentication
- [ ] Customer dashboard and profile
- [ ] Account management
- [ ] Beneficiary management
- [ ] Fund transfers
- [ ] Loan management
- [ ] Account opening and KYC
- [ ] Deposits and withdrawals
- [ ] Employee and branch operations
- [ ] Regional and executive dashboards
- [ ] Administration and permissions
- [ ] Customer service and complaints
- [ ] API testing
- [ ] CI/CD integration and reporting
- [ ] Consolidate the complete automation framework after test coverage is established

## Author

**Vikas Anant PAwar**

GitHub: https://github.com/CodeSuit

---

*This is an ongoing automation testing project. Banking workflows and test coverage will be updated as development and verification progress.*
