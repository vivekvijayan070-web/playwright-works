import test from "@playwright/test"

//import test= require ("node:test");


test('first test',async({page})=>{
    await page.goto("https://www.google.com/")
})