import test, { expect } from "@playwright/test";

test("SwagLab Login", async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    const actual_title = await page.title();
    console.log("Title of the page = "+actual_title);
    await expect(page).toHaveTitle("Swag Labs");

    await page.locator("#user-name").fill("standard_user"); //located by ID
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.locator('xpath=//*[@id="login-button"]').click();    //located using xpath
})