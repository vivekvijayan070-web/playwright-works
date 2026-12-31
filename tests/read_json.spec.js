import { test } from "@playwright/test";

// Import JSON data file
// const data = require("../Utils/logindata.json");
import data from "../Utils/logindata.json";

test("Swag login", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");

    await page.getByPlaceholder("Username").fill(data.email);

    await page.getByPlaceholder("Password").fill(data.Pass);

    await page.locator("#login-button").click();

});