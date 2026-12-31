import { test, expect } from '@playwright/test';

test("Multiple tabs", async ({ page, context }) => {

    await page.goto("https://www.facebook.com");

    const title = await page.title();
    console.log("Page 1 title is: " + title);

    const page2 = await context.newPage(); // To open another tab

    await page2.goto("https://www.google.com");

    const googleTitle = await page2.title();
    console.log("Page 2 title is: " + googleTitle);

    await page2.close(); // Close the second tab

});