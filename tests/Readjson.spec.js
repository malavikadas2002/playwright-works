import test from "@playwright/test";

import data from '../Utils/logindata.json'; // ".." will loacte the outside folders

test("SwagLabs Login", async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    
    await page.locator("#user-name").fill(data.email); //it will call the email id in the logindata json file and add
    await page.getByPlaceholder("Password").fill(data.pass);    ////it will call the password in the logindata json file and add
    await page.locator('xpath=//*[@id="login-button"]').click();    //located using xpath
})