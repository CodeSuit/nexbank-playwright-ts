
import { test, expect } from "@playwright/test";


const baseURL="https://mynex.runasp.net/";
test("HOME-001: Verify homepage availability", async ({ page }) => {

    // 1. Navigate to homepage
    const response = await page.goto(baseURL + "Public/Home.aspx", {
        waitUntil: "networkidle"
    });

    // 2. Verify HTTP response
    expect(response, "Expected a valid network response").not.toBeNull();

    expect(response!.status(), "Expected HTTP 200 status").toBe(200);

    

});



test("HOME-002: Verify homepage title", async ({ page }) => {

  await page.goto(baseURL);
  //  Verify page title
    await expect(page).toHaveTitle("NexBank | Banking with confidence");
  
});

test("HOME-003: Verify homepage logo", async ({ page }) => {
  await page.goto(baseURL);
  //  Verify homepage logo
    await expect(page.getByAltText("NexBank-MainLogo")).toBeVisible();
  
});

test("HOME-004: Verify home navigation", async ({ page }) => {
  await page.goto(baseURL + "Public/Home.aspx" ); 
 await page.locator("//a[@id='acess-your-acct']").click({ force: true });
  await expect(page).toHaveURL(baseURL + "Public/Home.aspx");

});

test("HOME-005: Verify links on homepage", async ({ page }) => {
  await page.goto(baseURL); 

  await page.locator("//a[@id='home-nav']").click();
  await expect(page).toHaveURL(baseURL + "Public/Home.aspx");
  await page.goBack();

  await page.locator("//a[@id='about']").click();
  await expect(page).toHaveURL(baseURL + "Public/About.aspx");
  await page.goBack();

  await page.locator("//a[@id='contact']").click();
  await expect(page).toHaveURL(baseURL + "Public/Contact.aspx");
  await page.goBack();

  await page.locator("//a[@id='acess-your-acct']").click({ force: true });
  await expect(page).toHaveURL(baseURL);
  await page.goBack();

  await page.locator("//a[@id='sign-in']").click();
  await expect(page).toHaveURL(baseURL + "Public/Login.aspx");    
  await page.goBack();

});


  

