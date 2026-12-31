import {test,expect} from "@playwright/test";

//test.beforeEach -> runs before every test in this file
test.beforeEach(async({page})=>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details&");
});

test("Radio button", async({page})=>{

    let femaleradio = page.getByLabel("Female");    //locating the radio button
    let femalecheck = await femaleradio.isChecked();    //verify the radio button is checked or not, it returns a value in true or false

    //if not selected ,click to select it
    if(femalecheck==false)
    {
        await femaleradio.click(); //also .check() can be used
    }
    else
    {
        console.log("Female radio button is already checked");
    }

    await page.waitForTimeout(2000);

    //Assertion -> verify that the radio button is selected
    await expect(femaleradio).toBeChecked();
})