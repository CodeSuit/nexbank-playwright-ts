# NexBank Homepage – Detailed Test Cases

- **Document version:** 1.1
- **Last updated:** 2026-12-16
- **Status:** Draft – source-derived test design
- **Application page:** `NexBank.Web/Public/Home.aspx`
- **Code-behind:** `NexBank.Web/Public/Home.aspx.cs`
- **Execution status:** All cases Not Executed
- **Source workbook:** `NexBank_Homepage_Test_Cases.xlsx`

---

## Summary Dashboard

### Test Case Count by Test Type

| Test Type | Test Case Range | Count |
| :--- | :--- | :---: |
| Functional | `HOME-001` – `HOME-038` | 38 |
| Database / Integration | `HOME-DB-001` – `HOME-DB-007` | 7 |
| Responsive UI | `HOME-UI-001` – `HOME-UI-012` | 12 |
| Security | `HOME-SEC-001` – `HOME-SEC-007` | 7 |
| Accessibility | `HOME-ACC-001` – `HOME-ACC-007` | 7 |
| **Total** | | **71** |

### Test Case Count by Priority

| Priority | Count |
| :--- | :---: |
| Critical | 12 |
| High | 22 |
| Medium | 30 |
| Low | 7 |
| **Total** | **71** |

### Execution Status Summary

| Execution Status | Count |
| :--- | :---: |
| Not Executed | 71 |
| Passed | 0 |
| Failed | 0 |
| Blocked | 0 |
| **Total** | **71** |

---

## Scope and Source Evidence

The cases are based on the actual homepage markup and code-behind. Verified page elements include the main navigation, hero CTAs, services cards, dynamic active-branch repeater, four portal links, trust section, final sign-in CTA, and footer.

The code-behind calls `BindActiveBranches()` only when `!IsPostBack`. Its SQL query selects rows from `dbo.Branches` where `IsActive = 1`, orders by `State`, `City`, `BranchName`, and substitutes fallback strings for blank/NULL phone and email. On exception, it shows a generic branch-unavailable message. Repeater values use `<%#: Eval(...) %>` data-binding syntax, which HTML-encodes output.

---

## Functional Test Cases (`HOME-001` – `HOME-038`)

| Test Case ID | Req ID | Title | Objective | Preconditions | Test Data | Steps | Expected Result | Actual Result | Priority | Automation | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| HOME-001 | REQ-HOME-001 | Open homepage | Verify homepage availability | Web application deployed; database available | GET ~/Public/Home.aspx | Open homepage URL | Homepage renders without an unhandled error | Not Executed | Critical | Candidate | Not Executed |
| HOME-002 | REQ-HOME-002 | Verify page title | Verify browser title | Homepage loaded | N/A | Inspect document title | NexBank \| Banking with confidence | Not Executed | Low | Candidate | Not Executed |
| HOME-003 | REQ-HOME-003 | Verify main logo | Check brand logo visibility | Homepage loaded | N/A | Inspect `#mainlogo` | Logo is visible with NexBank alternative text | Not Executed | Medium | Candidate | Not Executed |
| HOME-004 | REQ-HOME-004 | Click NexBank logo | Verify home navigation | Homepage loaded | N/A | Click `#home-nav` | Navigates to `~/Public/Home.aspx` | Not Executed | High | Candidate | Not Executed |
| HOME-005 | REQ-HOME-005 | Verify main navigation | Check navigation links | Homepage loaded | N/A | Inspect main navigation | Personal, Services, Branches, About, Contact and Sign in are present | Not Executed | Medium | Candidate | Not Executed |
| HOME-006 | REQ-HOME-006 | Click Personal | Verify in-page anchor | Homepage loaded | N/A | Click Personal link | Navigates to `#personal` section | Not Executed | Medium | Candidate | Not Executed |
| HOME-007 | REQ-HOME-007 | Click Services | Verify services anchor | Homepage loaded | N/A | Click Services link | Navigates to `#personal` section containing services | Not Executed | Medium | Candidate | Not Executed |
| HOME-008 | REQ-HOME-008 | Click Branches | Verify branch anchor | Homepage loaded | N/A | Click Branches link | Navigates to `#branches` section | Not Executed | Medium | Candidate | Not Executed |
| HOME-009 | REQ-HOME-009 | Click About | Verify About navigation | Homepage loaded | N/A | Click About | Navigates to `~/Public/About.aspx` | Not Executed | High | Candidate | Not Executed |
| HOME-010 | REQ-HOME-010 | Click Contact | Verify Contact navigation | Homepage loaded | N/A | Click Contact | Navigates to `~/Public/Contact.aspx` | Not Executed | High | Candidate | Not Executed |
| HOME-011 | REQ-HOME-011 | Click Sign in | Verify customer sign-in CTA | Homepage loaded | N/A | Click `#sign-in` | Navigates to `~/Public/Login.aspx` | Not Executed | Critical | Candidate | Not Executed |
| HOME-012 | REQ-HOME-012 | Click Access your account | Verify hero CTA | Homepage loaded | N/A | Click `#acess-your-acct` | Navigates to `~/Public/Login.aspx` | Not Executed | Critical | Candidate | Not Executed |
| HOME-013 | REQ-HOME-013 | Click Explore banking | Verify explore CTA | Homepage loaded | N/A | Click `#explore-bank` | Navigates to `~/Public/Contact.aspx` | Not Executed | Medium | Candidate | Not Executed |
| HOME-014 | REQ-HOME-014 | Verify service cards | Check displayed service categories | Homepage loaded | N/A | Inspect services section | Everyday banking, Payments and transfers, Loans and plans appear | Not Executed | Medium | Candidate | Not Executed |
| HOME-015 | REQ-HOME-015 | Verify active branch listing | Check active branch filtering | DB has active and inactive branches | Synthetic active/inactive branch rows | Load homepage and inspect branch cards | Only `IsActive=1` branches are displayed | Not Executed | High | Candidate | Not Executed |
| HOME-016 | REQ-HOME-016 | Verify branch count | Check displayed count | Known number of active test branches | 5 active branches | Compare `litBranchCount` with rendered cards | Count equals number of active rows returned | Not Executed | High | Candidate | Not Executed |
| HOME-017 | REQ-HOME-017 | Verify branch details | Check displayed branch fields | Active branch exists | Synthetic branch with all fields populated | Inspect branch card | Name, code, address, city, state, postal code, phone and email display | Not Executed | High | Candidate | Not Executed |
| HOME-018 | REQ-HOME-018 | Verify inactive branch exclusion | Ensure inactive branches are hidden | DB contains inactive branch | `IsActive=0` branch | Load homepage; search for branch | Inactive branch is not displayed | Not Executed | High | Candidate | Not Executed |
| HOME-019 | REQ-HOME-019 | Verify branch sorting | Check SQL ordering | Several active branches exist | Different State, City and BranchName values | Load homepage and inspect order | Rows sorted ascending by State, City, BranchName | Not Executed | Medium | Candidate | Not Executed |
| HOME-020 | REQ-HOME-020 | Phone is NULL | Check phone fallback | Active branch exists | `Phone=NULL` | Load homepage; inspect phone | Contact branch for details is displayed | Not Executed | Medium | Candidate | Not Executed |
| HOME-021 | REQ-HOME-021 | Phone is empty | Check empty phone fallback | Active branch exists | `Phone=''` | Load homepage; inspect phone | Contact branch for details is displayed | Not Executed | Medium | Candidate | Not Executed |
| HOME-022 | REQ-HOME-022 | Email is NULL | Check email fallback | Active branch exists | `Email=NULL` | Load homepage; inspect email | Email not available is displayed | Not Executed | Medium | Candidate | Not Executed |
| HOME-023 | REQ-HOME-023 | Email is empty | Check empty email fallback | Active branch exists | `Email=''` | Load homepage; inspect email | Email not available is displayed | Not Executed | Medium | Candidate | Not Executed |
| HOME-024 | REQ-HOME-024 | No active branches | Check empty-state message | DB reachable; no active branch records | Zero rows with `IsActive=1` | Load homepage | No active branches are currently available message appears | Not Executed | High | Candidate | Not Executed |
| HOME-025 | REQ-HOME-025 | Branch query failure | Check exception handling | Test DB environment permits controlled failure | Simulated SQL connection/query exception | Load homepage while query fails | Warning panel displays generic temporary-unavailable message; no stack trace | Not Executed | Critical | Candidate | Not Executed |
| HOME-026 | REQ-HOME-026 | Customer Login portal | Verify customer portal link | Homepage loaded | N/A | Click Customer Login | Navigates to `~/Public/Login.aspx` | Not Executed | Critical | Candidate | Not Executed |
| HOME-027 | REQ-HOME-027 | Staff Login portal | Verify staff portal link | Homepage loaded | N/A | Click CSE / Teller / BM | Navigates to `~/Public/StaffLogin.aspx` | Not Executed | Critical | Candidate | Not Executed |
| HOME-028 | REQ-HOME-028 | Admin Login portal | Verify admin portal link | Homepage loaded | N/A | Click Admin Login | Navigates to `~/Public/AdminLogin.aspx` | Not Executed | Critical | Candidate | Not Executed |
| HOME-029 | REQ-HOME-029 | CEO / Executive portal | Verify executive portal link | Homepage loaded | N/A | Click CEO / Executive | Navigates to `~/Public/CEOLogin.aspx` | Not Executed | Critical | Candidate | Not Executed |
| HOME-030 | REQ-HOME-030 | Talk to our team | Verify contact CTA | Homepage loaded | N/A | Click `#talk-to-nexbank` | Navigates to `~/Public/Contact.aspx` | Not Executed | Medium | Candidate | Not Executed |
| HOME-031 | REQ-HOME-031 | Sign in securely | Verify final CTA | Homepage loaded | N/A | Click `#public-login-two` | Navigates to `~/Public/Login.aspx` | Not Executed | High | Candidate | Not Executed |
| HOME-032 | REQ-HOME-032 | Footer About and Contact | Verify footer navigation | Homepage loaded | N/A | Click footer About and Contact separately | `About.aspx` and `Contact.aspx` open respectively | Not Executed | Medium | Candidate | Not Executed |
| HOME-033 | REQ-HOME-033 | Verify trust section content | Check trust section presence and copy | Homepage loaded | N/A | Scroll to and inspect trust section | Trust section and its security/reliability statements render visibly | Not Executed | Medium | Candidate | Not Executed |
| HOME-034 | REQ-HOME-034 | Verify all four portal cards rendered | Confirm all four role portal entries are visible on homepage | Homepage loaded | N/A | Inspect portal links section | Customer Login, CSE / Teller / BM, Admin Login, and CEO / Executive links are all visible | Not Executed | High | Candidate | Not Executed |
| HOME-035 | REQ-HOME-035 | Verify HTTP 200 response on initial load | Confirm successful HTTP status code for Home.aspx | Web application deployed | GET ~/Public/Home.aspx | Request homepage and check response status code | Server responds with HTTP 200 OK | Not Executed | High | Candidate | Not Executed |
| HOME-036 | REQ-HOME-036 | Verify footer brand and copyright text | Check footer branding and copyright notice | Homepage loaded | N/A | Inspect footer region | NexBank brand identity and copyright/legal footer text display without truncation | Not Executed | Low | Candidate | Not Executed |
| HOME-037 | REQ-HOME-037 | Direct anchor URL navigation | Verify direct hash navigation to homepage sections | Homepage loaded | `~/Public/Home.aspx#branches` | Open URL with `#branches` fragment directly | Page loads and scrolls/focuses to the `#branches` section without error | Not Executed | Low | Candidate | Not Executed |
| HOME-038 | REQ-HOME-038 | Repeated page reload consistency | Verify consistent rendering across consecutive reloads | Homepage loaded; branch data unchanged | N/A | Reload `Home.aspx` multiple times and compare branch count and key elements | Rendered branch count, ordering, and core sections remain consistent across reloads | Not Executed | Medium | Candidate | Not Executed |

---

## Database / Integration Test Cases (`HOME-DB-001` – `HOME-DB-007`)

| Test Case ID | Req ID | Title | Objective | Preconditions | Test Data | Steps | Expected Result | Actual Result | Priority | Automation | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| HOME-DB-001 | REQ-HOME-DB-001 | Multiple active branches | Verify repeater binding | DB reachable | 5 active branch rows | Load homepage | All 5 returned active branch cards render | Not Executed | High | Candidate | Not Executed |
| HOME-DB-002 | REQ-HOME-DB-002 | Mixed active/inactive rows | Verify active filter | DB reachable | 3 active, 2 inactive | Load homepage | Only 3 active branch cards render | Not Executed | High | Candidate | Not Executed |
| HOME-DB-003 | REQ-HOME-DB-003 | Zero active rows | Verify empty state | DB reachable | No active rows | Load homepage | Empty-state panel is visible | Not Executed | High | Candidate | Not Executed |
| HOME-DB-004 | REQ-HOME-DB-004 | Special characters in branch fields | Verify HTML encoding | Synthetic branch inserted in test DB | BranchName contains `<` and `>` characters | Load homepage and inspect DOM/text | Values render as encoded text, not executable markup | Not Executed | High | Candidate | Not Executed |
| HOME-DB-005 | REQ-HOME-DB-005 | Large active branch result set | Verify multiple-row binding | Disposable DB only | Large synthetic set | Load homepage and inspect cards/count | All returned rows bind; page remains usable | Not Executed | Medium | Candidate | Not Executed |
| HOME-DB-006 | REQ-HOME-DB-006 | Postback behavior | Verify Page_Load guard | Homepage has a controlled postback trigger in test harness | Existing branch data | Trigger postback; monitor data binding | `BindActiveBranches` is not called again on postback | Not Executed | Medium | Candidate | Not Executed |
| HOME-DB-007 | REQ-HOME-DB-007 | Whitespace-only phone and email values | Verify SQL NULLIF/ISNULL fallback behavior on blank/whitespace strings | DB reachable; active branch row present | `Phone='   '`, `Email='   '` | Load homepage and inspect branch phone and email text | Fallback strings display cleanly as configured by SQL fallback logic | Not Executed | Medium | Candidate | Not Executed |

---

## Responsive UI Test Cases (`HOME-UI-001` – `HOME-UI-012`)

| Test Case ID | Req ID | Title | Objective | Preconditions | Test Data | Steps | Expected Result | Actual Result | Priority | Automation | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| HOME-UI-001 | REQ-HOME-UI-001 | Desktop 1920x1080 | Desktop layout | Homepage loaded | 1920x1080 | Open homepage and inspect sections | No unintended overlap or horizontal overflow | Not Executed | Medium | Candidate | Not Executed |
| HOME-UI-002 | REQ-HOME-UI-002 | Laptop 1366x768 | Laptop layout | Homepage loaded | 1366x768 | Inspect nav, hero, cards and footer | Content remains visible and usable | Not Executed | Medium | Candidate | Not Executed |
| HOME-UI-003 | REQ-HOME-UI-003 | Tablet 768x1024 | Tablet layout | Homepage loaded | 768x1024 | Inspect navigation and grids | Layout adapts without overlapping content | Not Executed | Medium | Candidate | Not Executed |
| HOME-UI-004 | REQ-HOME-UI-004 | Mobile 375x812 | Mobile layout | Homepage loaded | 375x812 | Inspect all sections | Content fits viewport width and remains readable | Not Executed | High | Candidate | Not Executed |
| HOME-UI-005 | REQ-HOME-UI-005 | Mobile navigation toggle | Verify collapse menu | Mobile viewport | N/A | Tap `#btn-mainNavigation` twice | Menu opens and closes; `aria-expanded` reflects state | Not Executed | High | Candidate | Not Executed |
| HOME-UI-006 | REQ-HOME-UI-006 | Mobile service cards | Verify card stacking | Mobile viewport | N/A | Scroll to services | Cards stack without clipping | Not Executed | Medium | Candidate | Not Executed |
| HOME-UI-007 | REQ-HOME-UI-007 | Mobile branch cards | Verify branch card layout | Mobile viewport; branches exist | Synthetic branch rows | Scroll to branches | Branch details remain readable without horizontal page scroll | Not Executed | Medium | Candidate | Not Executed |
| HOME-UI-008 | REQ-HOME-UI-008 | Mobile footer | Verify footer usability | Mobile viewport | N/A | Scroll to footer | Footer links remain visible and tappable | Not Executed | Medium | Candidate | Not Executed |
| HOME-UI-009 | REQ-HOME-UI-009 | Browser zoom 200% | Verify zoom behavior | Homepage loaded | 200% zoom | Set browser zoom to 200% | Text and controls remain usable; no content becomes inaccessible | Not Executed | Medium | Candidate | Not Executed |
| HOME-UI-010 | REQ-HOME-UI-010 | Keyboard navigation | Verify keyboard operation | Homepage loaded | Keyboard only | Tab through links and activate selected controls | Interactive elements can be reached and activated; focus visible | Not Executed | High | Candidate | Not Executed |
| HOME-UI-011 | REQ-HOME-UI-011 | Landscape mobile viewport (812x375) | Verify layout in landscape mobile orientation | Homepage loaded | 812x375 | Rotate or resize viewport to 812x375 and inspect header, hero, and branch section | Header remains usable and sections render without overlap or severe clipping | Not Executed | Low | Candidate | Not Executed |
| HOME-UI-012 | REQ-HOME-UI-012 | Long branch field wrapping | Verify text wrapping on long branch names or addresses | Disposable QA DB with long branch text | Long BranchName and Address string | Load homepage and inspect branch card layout | Long strings wrap cleanly inside card boundaries without breaking grid alignment | Not Executed | Low | Candidate | Not Executed |

---

## Security Test Cases (`HOME-SEC-001` – `HOME-SEC-007`)

| Test Case ID | Req ID | Title | Objective | Preconditions | Test Data | Steps | Expected Result | Actual Result | Priority | Automation | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| HOME-SEC-001 | REQ-HOME-SEC-001 | HTML-like branch name | Check encoded data rendering | Disposable QA DB | Branch name with HTML metacharacters | Load homepage and inspect rendered output | Branch value is HTML encoded by `<%#: Eval(...) %>` | Not Executed | High | Candidate | Not Executed |
| HOME-SEC-002 | REQ-HOME-SEC-002 | Script-like branch content | Check script injection resistance | Disposable QA DB | Harmless script-like string in branch field | Load homepage; observe execution and DOM | Script does not execute; value displayed as text | Not Executed | Critical | Candidate | Not Executed |
| HOME-SEC-003 | REQ-HOME-SEC-003 | Inspect page source | Check server secret exposure | Homepage loaded | N/A | View page source and network responses | No DB credentials, passwords or connection strings exposed | Not Executed | Critical | Candidate | Not Executed |
| HOME-SEC-004 | REQ-HOME-SEC-004 | Public branch information scope | Check public data minimization | Synthetic branch data exists | Only intended public branch fields | Inspect response and rendered cards | Only fields selected by homepage query are exposed | Not Executed | High | Candidate | Not Executed |
| HOME-SEC-005 | REQ-HOME-SEC-005 | CDN unavailable | Check dependency failure behavior | Network interception available | Block Bootstrap CDN | Load homepage and inspect layout/navigation | No server failure; impact of unavailable CSS/JS is documented | Not Executed | Medium | Candidate | Not Executed |
| HOME-SEC-006 | REQ-HOME-SEC-006 | Exception detail suppression in UI | Verify stack traces and SQL errors do not leak on failure | Test DB environment permits controlled failure | Simulated SQL exception | Trigger branch query failure and inspect rendered HTML/warning panel | Only generic warning message appears; no SQL state, table names, or stack trace exposed | Not Executed | Critical | Candidate | Not Executed |
| HOME-SEC-007 | REQ-HOME-SEC-007 | Special characters in city, state, and address fields | Verify HTML encoding across all bound repeater fields | Disposable QA DB | City, State, and Address containing `<`, `>`, `&`, or `"` | Load homepage and inspect rendered DOM text and markup | All bound repeater fields render HTML-encoded without injecting DOM nodes | Not Executed | High | Candidate | Not Executed |

---

## Accessibility Test Cases (`HOME-ACC-001` – `HOME-ACC-007`)

| Test Case ID | Req ID | Title | Objective | Preconditions | Test Data | Steps | Expected Result | Actual Result | Priority | Automation | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| HOME-ACC-001 | REQ-HOME-ACC-001 | Logo alternative text | Check image accessible name | Homepage loaded | N/A | Inspect logo image alt attribute | Main logo has meaningful alt text | Not Executed | Low | Candidate | Not Executed |
| HOME-ACC-002 | REQ-HOME-ACC-002 | Navigation label | Check accessible navigation name | Homepage loaded | N/A | Inspect nav `aria-label` | Main navigation has accessible label | Not Executed | Medium | Candidate | Not Executed |
| HOME-ACC-003 | REQ-HOME-ACC-003 | Menu expanded state | Check `aria-expanded` | Mobile viewport | N/A | Toggle navigation open/closed | `aria-expanded` updates to true/false | Not Executed | Medium | Candidate | Not Executed |
| HOME-ACC-004 | REQ-HOME-ACC-004 | Keyboard-only operation | Check keyboard access | Homepage loaded | N/A | Navigate links using keyboard | Links/buttons operable and focus indication visible | Not Executed | High | Candidate | Not Executed |
| HOME-ACC-005 | REQ-HOME-ACC-005 | Color contrast | Check text contrast | Homepage loaded | Rendered color combinations | Run accessibility contrast audit | Text meets WCAG target agreed for project | Not Executed | Medium | Candidate | Not Executed |
| HOME-ACC-006 | REQ-HOME-ACC-006 | Meaningful link and button names | Verify interactive links and CTAs have clear accessible names | Homepage loaded | N/A | Inspect accessible names for header links, hero CTAs, portal links, and footer links | Each link and CTA exposes a clear, non-generic accessible name | Not Executed | Medium | Candidate | Not Executed |
| HOME-ACC-007 | REQ-HOME-ACC-007 | Heading hierarchy on homepage | Verify logical heading structure across homepage sections | Homepage loaded | N/A | Inspect heading levels (`h1` through `h6`) from top to bottom | Single primary `h1` is present with logical heading progression across sections | Not Executed | Low | Candidate | Not Executed |

---

## Source-Derived Observations

1. The navigation link labelled **Services** points to `#personal`, the same anchor as **Personal**. This is current markup behavior; confirm whether intentional.
2. Branch list is read directly from `dbo.Branches`; no separate service layer is used in this page's code-behind.
3. The branch query filters active records (`IsActive = 1`) and sorts by `State`, `City`, and `BranchName`.
4. Branch phone/email fallback strings are supplied by SQL `ISNULL(NULLIF(...))`.
5. The catch block displays a generic warning; verify that no exception detail leaks.
6. `Page_Load` binds branches only on initial load (`!IsPostBack`); it does not refresh them on postback.
7. Bootstrap CSS, Bootstrap Icons CSS, and Bootstrap JS are loaded from CDN references.
8. Destination page functionality should be covered by separate page-specific suites.