import test, { expect } from "@playwright/test";

test('titleverification',async({page})=>{
    await page.goto("https://www.facebook.com/")

    const actualtitle=await page.title();
    console.log("page title is :"+ actualtitle)

    await expect(page).toHaveTitle("Facebook – log in or sign up");
})
