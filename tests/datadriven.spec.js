import test from "@playwright/test";
import testdata from '../utils/test_data.json';
test.describe("Login Test", function () //group all login-related test under"login tests" for better organisation
{
    for (let data of testdata)//fetch each values from json file
    {
        test(`Swag login ${data.email}`, async ({ page }) => {
            await page.goto("https://www.saucedemo.com/")
            await page.getByPlaceholder("Username"
                
            ).fill(data.email);
            await page.getByPlaceholder("Password").fill(data.email);
            await page.waitForTimeout(2000);
            await page.locator("#login-button").click();
        });
    }
});