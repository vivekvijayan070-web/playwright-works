import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
});

test("Rediff registration form test", async ({ page }) => {
    await page.getByRole("textbox", { name: "Full Name" }).fill("lakshmi");
    await page.getByPlaceholder("Enter Rediffmail ID").fill("lakshmi@123");
    await page.getByLabel('Male', { exact: true }).click(); // --- radio button

    // --- Select Day using dropdown value ---
    const daydropdown = page.locator('.day');
    await daydropdown.selectOption("02");
    await page.waitForTimeout(2000);

    // --- Select Month using dropdown text (label) ---
    const monthdropdown = page.locator('select[class="middle month"]');
    await monthdropdown.selectOption({ label: "JUN" });
    await page.waitForTimeout(2000);

    // --- Select Year using dropdown index ---
    const yeardropdown = page.locator('xpath=/html/body/div[2]/div[2]/form/div/div[8]/select[3]');
    await yeardropdown.selectOption({ index: 2 });
    await page.waitForTimeout(2000);

    // --- Print selected value ---
    const dayvalue = await daydropdown.inputValue();
    console.log("selected date: " + dayvalue);

    // --- Count and assert all day options ---
    const dayoptions = page.locator('.day option');

    const daycount = await dayoptions.count();
    console.log("daycount = " + daycount);

    await expect(dayoptions).toHaveCount(32);
});