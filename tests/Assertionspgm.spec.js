import test, { expect } from "@playwright/test";
//import { beforeEach } from "node:test";

test.beforeEach(async ({ page }) => {
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
});

test("URL verify", async ({ page }) => {
    await expect(page).toHaveURL("https://register.rediff.com/register/register.php?FormName=user_details");
});

test("Title verify", async ({ page }) => {
    await expect(page).toHaveTitle("Rediffmail free unlimited title");
});

test("Checkbox ischecked", async ({ page }) => {
    await expect(page.getByRole("radio", { name: "male", exact: true })).toBeChecked();
});

test("creat my account button enable", async ({ page }) => {
    await expect(page.getByPlaceholder("Enter your fullname")).toBeEditable();
});

test("logo visibility", async ({ page }) => {
    await expect(page.getByTitle("rediffmail")).toBeVisible();
});

test.only("nonretrying assertions", async () => {

    // toBe() - Checks for an exact match, case-sensitive.
    let ob = "Welcome";
    expect(ob).toBe("Welcome");

    // toBeFalsy() - value should be null/undefined/false/0
    let falsevalue = null;
    expect(falsevalue).toBeFalsy();

    // toBeTruthy() - value should not be null/undefined/false/0
    let Password = "abc";
    expect(Password).toBeTruthy();

    // toBeNull() - value should be exactly null
    let nullvalue = null;
    expect(nullvalue).toBeNull();

    // toContain() - string should contain a substring (case-sensitive)
    let message = "account successfully created";
    expect(message).toContain("created");

});