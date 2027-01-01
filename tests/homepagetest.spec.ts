
import { test, expect, Page } from "@playwright/test";

const baseURL = "https://mynex.runasp.net/";
const homeURL = `${baseURL}Public/Home.aspx`;



test("HOME-001: Verify homepage availability", async ({ page }) => {
    const response = await page.goto(homeURL,{waitUntil: "domcontentloaded"});
    expect(response).not.toBeNull();
    expect(response!.status()).toBe(200);
});


test("HOME-002: Verify homepage title", async ({ page }) => {
    await page.goto(homeURL);
    await expect(page).toHaveTitle("NexBank | Banking with confidence");
});


test("HOME-003: Verify homepage logo", async ({ page }) => {
    await page.goto(homeURL);
    const logo = page.locator("#mainlogo");
    await expect(logo).toBeVisible();
    await expect(logo).toHaveAttribute("alt","NexBank-MainLogo");
});


test("HOME-004: Verify logo home navigation", async ({ page }) => {
    await page.goto(homeURL);
    await page.locator("#home-nav").click();
    await expect(page).toHaveURL(homeURL);
});


test("HOME-005: Verify main navigation links", async ({ page }) => {
    await page.goto(homeURL);

    const navigationLinks = ["Personal","Services","Branches","About","Contact","Sign in"];

    for (const linkName of navigationLinks) {  
              await expect(page.getByRole("link", {name: linkName,exact: true}).first()).toBeVisible();
    }
});

test("HOME-006: Click Personal", async ({ page }) => {
    await page.goto(homeURL);
    await page.getByRole("link", { name: "Personal", exact: true }).click();
    await expect(page).toHaveURL(/#personal$/);
    await expect(page.locator("#personal")).toBeVisible();
});

test("HOME-007: Click Services", async ({ page }) => {
     await page.goto(homeURL);
    await page.getByRole("link", { name: "Services", exact: true }).click();
    await expect(page).toHaveURL(/#personal$/);
    await expect(page.locator("#personal")).toBeVisible();
});

test("HOME-008: Click Branches", async ({ page }) => {
    await page.goto(homeURL);  
    await page.getByRole("link", { name: "Branches", exact: true }).click();
    await expect(page).toHaveURL(/#branches$/);
    await expect(page.locator("#branches")).toBeVisible();
});

test("HOME-009: Click About", async ({ page }) => {
     await page.goto(homeURL); 
    await page.locator('a[href="/Public/About.aspx"]').first().click();
    await expect(page).toHaveURL(`${baseURL}Public/About.aspx`);
});

test("HOME-010: Click Contact", async ({ page }) => {
     await page.goto(homeURL); 
    await page.locator('a[href="/Public/Contact.aspx"]').first().click();
    await expect(page).toHaveURL(`${baseURL}Public/Contact.aspx`);
});

test("HOME-011: Click Sign in", async ({ page }) => {
     await page.goto(homeURL); 
    await page.locator("#sign-in").click();
    await expect(page).toHaveURL(`${baseURL}Public/Login.aspx`);
});



test("HOME-012: Click Explore banking", async ({ page }) => {
     await page.goto(homeURL); 
    await page.locator("#explore-bank").click();
    await expect(page).toHaveURL(`${baseURL}Public/Contact.aspx`);
});

test("HOME-013: Verify service cards", async ({ page }) => {
     await page.goto(homeURL); 
    const section = page.locator("#personal");
    await expect(section).toBeVisible();
    await expect(section.getByText("Everyday banking", { exact: true })).toBeVisible();
    await expect(section.getByText("Payments and transfers", { exact: true })).toBeVisible();
    await expect(section.getByText("Loans and plans", { exact: true })).toBeVisible();
});

test("HOME-014: Verify Access your account navigation", async ({ page }) => {
    await page.goto(`${baseURL}Public/Home.aspx`);

    const accessAccount = page.locator("#acess-your-acct");

    await expect(accessAccount).toBeVisible();
    await expect(accessAccount).toHaveAttribute("href","/Public/Login.aspx");

});
test('homepage shows 41 active branches text', async ({ page }) => {
  await page.goto('https://mynex.runasp.net/');

  // Case-insensitive substring match (matches "41 Active Branches", "41 active branches", etc.)
  const branchesText = page.getByText('41 active branches');
  await expect(branchesText).toBeVisible();
});

