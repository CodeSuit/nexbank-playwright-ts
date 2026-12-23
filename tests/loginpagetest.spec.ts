import {test, expect} from "@playwright/test"; 
 
test("Staff Login Page Test", async({page})=>{

await page.goto("https://mynex.runasp.net/");

const logo = page.getByAltText("NexBank-MainLogo");
await expect(logo).toBeVisible();

const nexbankName = page.locator("//span[@id='nexbank-name']");

await expect(nexbankName).toHaveText("NexBank");


});