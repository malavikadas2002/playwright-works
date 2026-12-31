import test from "@playwright/test";

test("locators", async({page})=>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details&");

    await page.getByRole("textbox", {name:"Full Name"}).fill("malavika");

    await page.getByPlaceholder("Enter Rediffmail ID").fill("malavika123");

    await page.getByLabel("Female").click();    //radiobutton

    await page.getByAltText("Rediffmail").click();  //logo

//     await page.getByText("Rediff Home").click();    //rediffhome link

//     await page.getByTitle("Rediff Home").click();   //rediff home link
 })