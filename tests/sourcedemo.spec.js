import test from "@playwright/test";

test ("Locators",async({page})=>{
    await page.goto("https://www.saucedemo.com/");

    await page.getByPlaceholder("Username").fill("standard_user");

     await page.getByPlaceholder("Password").fill("secret_sauce");

     await page.locator('xpath=//*[@id="login-button"]').click();

})