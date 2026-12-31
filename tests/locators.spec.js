import test from "@playwright/test";
test ('locators',async({page})=>{
    await page.goto("https://register.rediff.com/register/register.php");
    await page.getByRole("textbox",{name: "Full name"}).fill("adarsh");
    await page.getByPlaceholder("Enter Rediffmail ID").fill("adarsh1234");
    await page.getByLabel('Male', { exact: true }).click();
    await page.getByAltText("Rediffmail").click();
})