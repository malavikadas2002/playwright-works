import test from "@playwright/test";

//const testdata = require("../Utils/testdata.json");   import json data file - method 1
import testdata from '../Utils/testdata.json'; //method 2

test.describe("Login Test", function()      //It groups all login related tests under "Login Test"
{
    for(let data of testdata)   //fetch each value from json file
    {
        //Loop through test data

        //create a unique test name for each set of credentials that's why we add username with testname
        //test("SwagLabs Login"+data.email, async({page})=>{
    
    test(`SwagLabs Login ${data.email}`, async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    
    await page.locator("#user-name").fill(data.email); //it will call the email id in the logindata json file and add
    await page.getByPlaceholder("Password").fill(data.pass);    ////it will call the password in the logindata json file and add
    await page.waitForTimeout(3000);
    await page.locator('xpath=//*[@id="login-button"]').click();    //located using xpath
    })
    }
})