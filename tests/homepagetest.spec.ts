
import { test, expect } from "@playwright/test";

test("HOME-001: Verify homepage availability", async ({ page }) => {

    // 1. Navigate to homepage
    const response = await page.goto("https://mynex.runasp.net/Public/Home.aspx", {
        waitUntil: "networkidle"
    });

    // 2. Verify HTTP response
    expect(response, "Expected a valid network response").not.toBeNull();

    expect(response!.status(), "Expected HTTP 200 status").toBe(200);

    // 3. Verify page title
    await expect(page).toHaveTitle(/NexBank/i);

    // 4. Verify hero heading
    await expect(page.getByRole("heading", {name: /A clearer way to move forward/i})).toBeVisible();

    // 5. Verify critical homepage sections
    await expect(page.getByText(/41 active branches/i)).toBeVisible();

    // 6. Verify portal entry points
    await expect(page.getByText(/Customer Login/i)).toBeVisible();

    await expect( page.getByText(/Admin Login/i)).toBeVisible();

});
