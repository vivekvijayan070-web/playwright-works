import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
});

test("Radio Button", async ({ page }) => {

    const femaleradio = page.getByLabel("Female");

    const femalecheck = await femaleradio.isChecked();

    if (femalecheck === false) {
        await femaleradio.check();
    } else {
        console.log("Female radio button is already selected");
    }

    await page.waitForTimeout(2000);

    await expect(femaleradio).toBeChecked();
});