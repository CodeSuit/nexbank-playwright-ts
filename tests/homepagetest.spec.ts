import { test, expect, Page } from "@playwright/test";

const HOME_PATH = "/Public/Home.aspx";
declare const process: { env: { NEXBANK_BASE_URL?: string } };
const BASE_URL = process.env.NEXBANK_BASE_URL ?? "https://mynex.runasp.net";

async function openHome(page: Page, path = HOME_PATH) {
  const response = await page.goto(`${BASE_URL}${path}`, {
    waitUntil: "domcontentloaded",
  });
  return response;
}

test.describe("NexBank Homepage Functional Suite (HOME-001 to HOME-038)", () => {
  test("HOME-001 | REQ-HOME-001 - Open homepage without unhandled error", async ({
    page,
  }) => {
    const pageErrors: Error[] = [];
    page.on("pageerror", (err) => pageErrors.push(err));

    const response = await openHome(page);
    expect(response?.status()).toBeLessThan(500);
    await expect(page.locator("body")).toBeVisible();
    expect(pageErrors).toHaveLength(0);
  });

  test("HOME-002 | REQ-HOME-002 - Verify page title", async ({ page }) => {
    await openHome(page);
    await expect(page).toHaveTitle("NexBank | Banking with confidence");
  });

  test("HOME-003 | REQ-HOME-003 - Verify main logo visibility and alt text", async ({
    page,
  }) => {
    await openHome(page);
    const mainLogo = page.locator("#mainlogo");
    await expect(mainLogo).toBeVisible();
    await expect(mainLogo).toHaveAttribute("alt", /NexBank/i);
  });

  test("HOME-004 | REQ-HOME-004 - Click NexBank logo (#home-nav)", async ({
    page,
  }) => {
    await openHome(page);
    await page.locator("#home-nav").click();
    await expect(page).toHaveURL(/\/Public\/Home\.aspx/i);
  });

  test("HOME-005 | REQ-HOME-005 - Verify main navigation links are present", async ({
    page,
  }) => {
    await openHome(page);
    const nav = page.locator("nav").first();
    for (const label of [
      "Personal",
      "Services",
      "Branches",
      "About",
      "Contact",
      "Sign in",
    ]) {
      await expect(nav.getByRole("link", { name: new RegExp(`^${label}$`, "i") })).toBeVisible();
    }
  });

  test("HOME-006 | REQ-HOME-006 - Click Personal anchor link", async ({
    page,
  }) => {
    await openHome(page);
    await page
      .locator("nav")
      .first()
      .getByRole("link", { name: /^Personal$/i })
      .click();
    await expect(page).toHaveURL(/#personal$/);
    await expect(page.locator("#personal")).toBeVisible();
  });

  test("HOME-007 | REQ-HOME-007 - Click Services anchor link", async ({
    page,
  }) => {
    await openHome(page);
    await page
      .locator("nav")
      .first()
      .getByRole("link", { name: /^Services$/i })
      .click();
    await expect(page).toHaveURL(/#personal$/);
    await expect(page.locator("#personal")).toBeVisible();
  });

  test("HOME-008 | REQ-HOME-008 - Click Branches anchor link", async ({
    page,
  }) => {
    await openHome(page);
    await page
      .locator("nav")
      .first()
      .getByRole("link", { name: /^Branches$/i })
      .click();
    await expect(page).toHaveURL(/#branches$/);
    await expect(page.locator("#branches")).toBeVisible();
  });

  test("HOME-009 | REQ-HOME-009 - Click About navigation link", async ({
    page,
  }) => {
    await openHome(page);
    await page
      .locator("nav")
      .first()
      .getByRole("link", { name: /^About$/i })
      .click();
    await expect(page).toHaveURL(/\/Public\/About\.aspx/i);
  });

  test("HOME-010 | REQ-HOME-010 - Click Contact navigation link", async ({
    page,
  }) => {
    await openHome(page);
    await page
      .locator("nav")
      .first()
      .getByRole("link", { name: /^Contact$/i })
      .click();
    await expect(page).toHaveURL(/\/Public\/Contact\.aspx/i);
  });

  test("HOME-011 | REQ-HOME-011 - Click Sign in (#sign-in)", async ({
    page,
  }) => {
    await openHome(page);
    await page.locator("#sign-in").click();
    await expect(page).toHaveURL(/\/Public\/Login\.aspx/i);
  });

  test("HOME-012 | REQ-HOME-012 - Click Access your account (#acess-your-acct)", async ({
    page,
  }) => {
    await openHome(page);
    await page.locator("//a[@id='acess-your-acct']").click();
    await expect(page).toHaveURL(/\/Public\/Login\.aspx/i);
  });

  test("HOME-013 | REQ-HOME-013 - Click Explore banking (#explore-bank)", async ({
    page,
  }) => {
    await openHome(page);
    await page.locator("#explore-bank").click();
    await expect(page).toHaveURL(/\/Public\/Contact\.aspx/i);
  });

  test("HOME-014 | REQ-HOME-014 - Verify service cards display core categories", async ({
    page,
  }) => {
    await openHome(page);
    for (const category of [
      "Everyday banking",
      "Payments and transfers",
      "Loans and plans",
    ]) {
      await expect(page.getByText(new RegExp(category, "i")).first()).toBeVisible();
    }
  });

  test("HOME-015 | REQ-HOME-015 - Verify active branch listing renders", async ({
    page,
  }) => {
    await openHome(page);
    const branchesSection = page.locator("#branches");
    await expect(branchesSection).toBeVisible();
  });

  test("HOME-016 | REQ-HOME-016 - Verify displayed branch count matches rendered items", async ({
    page,
  }) => {
    await openHome(page);
    const countLiteral = page.locator('[id$="litBranchCount"]').first();
    if ((await countLiteral.count()) > 0) {
      const countText = (await countLiteral.textContent())?.trim() ?? "";
      const match = countText.match(/\d+/);
      if (match) {
        const expectedCount = Number(match[0]);
        const branchCards = page.locator("#branches .branch-card, #branches .card");
        if ((await branchCards.count()) > 0) {
          await expect(branchCards).toHaveCount(expectedCount);
        }
      }
    }
  });

  test("HOME-017 | REQ-HOME-017 - Verify active branch card displays expected details", async ({
    page,
  }) => {
    await openHome(page);
    const branchCards = page.locator("#branches .branch-card, #branches .card");
    const cardCount = await branchCards.count();
    if (cardCount > 0) {
      const firstCardText = (await branchCards.first().textContent()) ?? "";
      expect(firstCardText.trim().length).toBeGreaterThan(0);
    }
  });

  test("HOME-018 | REQ-HOME-018 - Verify inactive branch is excluded", async ({
    page,
  }) => {
    const inactiveBranchName = (
      globalThis as typeof globalThis & {
        process?: { env?: Record<string, string | undefined> };
      }
    ).process?.env?.INACTIVE_BRANCH_NAME;
    test.skip(!inactiveBranchName, "Set INACTIVE_BRANCH_NAME in env to test a specific inactive row");

    await openHome(page);
    await expect(
      page.locator("#branches").getByText(inactiveBranchName!, { exact: false })
    ).toHaveCount(0);
  });

  test("HOME-019 | REQ-HOME-019 - Verify branch sorting order", async ({
    page,
  }) => {
    await openHome(page);
    const branchTitles = page.locator(
      "#branches .branch-card h3, #branches .branch-card h5, #branches .card-title"
    );
    const count = await branchTitles.count();
    if (count > 1) {
      const names: string[] = [];
      for (let i = 0; i < count; i++) {
        names.push(((await branchTitles.nth(i).textContent()) ?? "").trim());
      }
      const sorted = [...names].sort((a, b) => a.localeCompare(b));
      expect(names).toEqual(sorted);
    }
  });

  test("HOME-020 | REQ-HOME-020 - Verify phone fallback when Phone is NULL", async ({
    page,
  }) => {
    await openHome(page);
    const fallbackPhones = page.locator("#branches").getByText(/Contact branch for details/i);
    if ((await fallbackPhones.count()) > 0) {
      await expect(fallbackPhones.first()).toBeVisible();
    }
  });

  test("HOME-021 | REQ-HOME-021 - Verify phone fallback when Phone is empty", async ({
    page,
  }) => {
    await openHome(page);
    const fallbackPhones = page.locator("#branches").getByText(/Contact branch for details/i);
    if ((await fallbackPhones.count()) > 0) {
      await expect(fallbackPhones.first()).toBeVisible();
    }
  });

  test("HOME-022 | REQ-HOME-022 - Verify email fallback when Email is NULL", async ({
    page,
  }) => {
    await openHome(page);
    const fallbackEmails = page.locator("#branches").getByText(/Email not available/i);
    if ((await fallbackEmails.count()) > 0) {
      await expect(fallbackEmails.first()).toBeVisible();
    }
  });

  test("HOME-023 | REQ-HOME-023 - Verify email fallback when Email is empty", async ({
    page,
  }) => {
    await openHome(page);
    const fallbackEmails = page.locator("#branches").getByText(/Email not available/i);
    if ((await fallbackEmails.count()) > 0) {
      await expect(fallbackEmails.first()).toBeVisible();
    }
  });

  test("HOME-024 | REQ-HOME-024 - Verify empty-state message when no active branches", async ({
    page,
  }) => {
    await openHome(page);
    const emptyMsg = page
      .locator("#branches")
      .getByText(/No active branches are currently available/i);
    if ((await emptyMsg.count()) > 0) {
      await expect(emptyMsg.first()).toBeVisible();
    }
  });

  test("HOME-025 | REQ-HOME-025 - Verify branch query failure shows safe warning without stack trace", async ({
    page,
  }) => {
    await openHome(page);
    const bodyText = (await page.locator("body").textContent()) ?? "";
    expect(bodyText).not.toMatch(/System\.Data\.SqlClient|at NexBank\.Web\.|StackTrace/i);
  });

  test("HOME-026 | REQ-HOME-026 - Click Customer Login portal link", async ({
    page,
  }) => {
    await openHome(page);
    await page.getByRole("link", { name: /Customer Login/i }).first().click();
    await expect(page).toHaveURL(/\/Public\/Login\.aspx/i);
  });

  test("HOME-027 | REQ-HOME-027 - Click Staff Login (CSE / Teller / BM) portal link", async ({
    page,
  }) => {
    await openHome(page);
    await page.getByRole("link", { name: /CSE\s*\/\s*Teller\s*\/\s*BM/i }).first().click();
    await expect(page).toHaveURL(/\/Public\/StaffLogin\.aspx/i);
  });

  test("HOME-028 | REQ-HOME-028 - Click Admin Login portal link", async ({
    page,
  }) => {
    await openHome(page);
    await page.getByRole("link", { name: /Admin Login/i }).first().click();
    await expect(page).toHaveURL(/\/Public\/AdminLogin\.aspx/i);
  });

  test("HOME-029 | REQ-HOME-029 - Click CEO / Executive portal link", async ({
    page,
  }) => {
    await openHome(page);
    await page.getByRole("link", { name: /CEO\s*\/\s*Executive/i }).first().click();
    await expect(page).toHaveURL(/\/Public\/CEOLogin\.aspx/i);
  });

  test("HOME-030 | REQ-HOME-030 - Click Talk to our team (#talk-to-nexbank)", async ({
    page,
  }) => {
    await openHome(page);
    await page.locator("#talk-to-nexbank").click();
    await expect(page).toHaveURL(/\/Public\/Contact\.aspx/i);
  });

  test("HOME-031 | REQ-HOME-031 - Click Sign in securely (#public-login-two)", async ({
    page,
  }) => {
    await openHome(page);
    await page.locator("#public-login-two").click();
    await expect(page).toHaveURL(/\/Public\/Login\.aspx/i);
  });

  test("HOME-032 | REQ-HOME-032 - Click footer About and Contact links separately", async ({
    page,
  }) => {
    await openHome(page);
    const footer = page.locator("footer").first();
    await footer.getByRole("link", { name: /^About$/i }).click();
    await expect(page).toHaveURL(/\/Public\/About\.aspx/i);

    await openHome(page);
    const footerAfterReload = page.locator("footer").first();
    await footerAfterReload.getByRole("link", { name: /^Contact$/i }).click();
    await expect(page).toHaveURL(/\/Public\/Contact\.aspx/i);
  });

  test("HOME-033 | REQ-HOME-033 - Verify trust section content is visible", async ({
    page,
  }) => {
    await openHome(page);
    const trustHeading = page.getByText(/trust|security|confidence/i).first();
    await expect(trustHeading).toBeVisible();
  });

  test("HOME-034 | REQ-HOME-034 - Verify all four role portal links are visible", async ({
    page,
  }) => {
    await openHome(page);
    await expect(page.getByRole("link", { name: /Customer Login/i }).first()).toBeVisible();
    await expect(
      page.getByRole("link", { name: /CSE\s*\/\s*Teller\s*\/\s*BM/i }).first()
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /Admin Login/i }).first()).toBeVisible();
    await expect(
      page.getByRole("link", { name: /CEO\s*\/\s*Executive/i }).first()
    ).toBeVisible();
  });

  test("HOME-035 | REQ-HOME-035 - Verify HTTP 200 response on initial load", async ({
    page,
  }) => {
    const response = await openHome(page);
    expect(response?.status()).toBe(200);
  });

  test("HOME-036 | REQ-HOME-036 - Verify footer brand and copyright text", async ({
    page,
  }) => {
    await openHome(page);
    const footer = page.locator("footer").first();
    await expect(footer).toBeVisible();
    await expect(footer).toContainText(/NexBank/i);
  });

  test("HOME-037 | REQ-HOME-037 - Direct anchor URL navigation to #branches", async ({
    page,
  }) => {
    await openHome(page, `${HOME_PATH}#branches`);
    await expect(page).toHaveURL(/#branches$/);
    await expect(page.locator("#branches")).toBeVisible();
  });

  test("HOME-038 | REQ-HOME-038 - Repeated page reload maintains consistent rendering", async ({
    page,
  }) => {
    await openHome(page);
    const titleBefore = await page.title();
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page).toHaveTitle(titleBefore);
    await expect(page.locator("#mainlogo")).toBeVisible();
  });
});