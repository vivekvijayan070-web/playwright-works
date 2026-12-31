import { test, expect } from '@playwright/test';

test("singlefile", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.mouse.wheel(0, 2000);

    // Single file upload
    const single = page.locator("#singleFileInput");
    await single.setInputFiles("C:\Users\HP\Downloads\ssc hallticket.pdf");
    await page.waitForTimeout(2000);

    // Multiple file upload
    const multiple = page.locator("#multipleFilesInput");
    await multiple.setInputFiles([
        "C:\Users\HP\Downloads\ssc hallticket.pdf",
        "C:\Users\HP\Downloads\ssc hallticket.pdf"
    ]);
    await page.waitForTimeout(2000);

});