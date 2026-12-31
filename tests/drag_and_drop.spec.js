import test from "@playwright/test";

test("Drag And Drop",async ({page})=>
{
    await page.goto("https://webdriveruniversity.com/Actions/index.html");
    await page.waitForLoadState();
    
    const src=await page.locator("#draggable").dragTo();
    const des=await page.locator("#droppable");
    await src.dragTo(des);
    await page.waitForTimeout(2000);
});