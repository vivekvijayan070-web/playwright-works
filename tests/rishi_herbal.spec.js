import test, { expect } from "@playwright/test";
//import { beforeEach } from "node:test";


test ("Rishiherbs",async({page})=>{
    await page.goto("https://rishiherbalindia.linker.store/");
    const actualTitle=await page.title();
    console.log("Page Title is:"+actualTitle);

    await expect (page).toHaveTitle("Rishi Herbal India");
});

test("Logo visibility",async({page})=>{
    await expect(page.getByTitle("Rishi Herbal India-logo")).toBeVerify();
});

test("Search Shampoo",async({page})=>{
    await expect(page.getByPlaceholder("Search Product")).fill("Shampoo");
    await expect(page.locator(xpath="//*[@id='search']/span").click());
});