import test, { expect } from "@playwright/test";


test("double and right click",async({page})=>
{
    await page.goto("https://demoqa.com/buttons");
    await page.waitForLoadState();

    //---DOUBLE CLICK---

   const doubleclick= await page.locator(`xpath=//*[@id="doubleClickBtn"]`);
   doubleclick. dblclick();
   await expect(page.locator("#doubleClickMessage")).toHaveText("You have done a double click");

   //--RIGHT CLICK---

   const Rightclick=await page.locator(`xpath=//*[@id="rightClickBtn"]`).click({button:'right'});
    await expect(page.locator("#rightClickMessage")).toHaveText("You have done a right click");
    await page.waitForTimeout(2000);

    //--CLICK (ID IS DYNAMIC)--
    await page.getByRole('button',{name:'Click Me',exact:true}).click();


});