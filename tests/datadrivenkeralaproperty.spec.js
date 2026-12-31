import test from "@playwright/test";

import testdata from '../Utils/testdata.json';

test.describe("Login Test",function()
{
    for(let data of testdata)
    {

        test(`Kerala Property Login ${data.email}`, async({page})=>
        {
            await page.goto("https://keralaproperty.in/member/login/");
            await page.locator('#ulogin').fill(data.email);
            await page.locator('#upass').fill(data.pass);
            await page.waitForTimeout(3000);
            await page.locator('#sub_logbtn').click();
        })
    }
})