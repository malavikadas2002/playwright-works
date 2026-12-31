import {test, expect} from "@playwright/test";

test.beforeEach(async({page})=>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details&");
});

test("dropdown", async({page})=>{

    //---select day using dropdown value---

    //let daydropdown = page.locator('select[class="day"]');
    let daydropdown = page.locator('.day');
    await daydropdown.selectOption("02");
    await page.waitForTimeout(2000);

    //--- select month using dropdown text(label)---
    let monthdropdown = page.locator('select[class="middle month"]');
    await monthdropdown.selectOption({label: "JUN"});
    await page.waitForTimeout(2000);

    //---select year using dropdown index ---
    let yeardropdown = page.locator('xpath = /html/body/div[2]/div[2]/form/div/div[8]/select[3]');
    await yeardropdown.selectOption({index: 2});    //select by index, index starts from 0
    await page.waitForTimeout(2000);

    //to print the selected value
    const dayvalue = await daydropdown.inputValue();
    console.log("Selected date = "+dayvalue);

    //To count total number of days in the day dropdown (count number of options in the dropdown)
    const dayoptions = await page.locator('xpath=/html/body/div[2]/div[2]/form/div/div[8]/select[1]/option')   //locate options

    //mthd1
    const daycount = await dayoptions.count();
    console.log("daycount = "+daycount);

    //mthd2
    await expect(dayoptions).toHaveCount(32);  //assertion
});