import test from "@playwright/test";

test.beforeEach(async({page})=>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details&");
});

test("Copy Paste", async({page})=>{
    //Locate the full name field using placeholder
    const fullname = await page.getByPlaceholder('Enter your full name');
    //Type text into field
    await fullname.fill("Malavika Abhijith");

    //Click to focus
    await fullname.click();

    //Copy the text(Ctrl+A ->Ctrl+c)
    await page.keyboard.press("Control+A");
    await page.keyboard.press("Control+C");

    //Move to the next input field
    //await page.keyboard.press("Tab");
    await page.getByPlaceholder('Enter Rediffmail ID').click();

    //Paste the copied text(Control +V)
    await page.keyboard.press("Control+V");

    //Just to Observe the result
    await page.waitForTimeout(2000);
})

test.only("Select Last Word",async({page})=>{

    //Locate full name textbox using placeholder
     const fullname = await page.getByPlaceholder('Enter your full name');
    //Type text into field
    await fullname.fill("Malavika Abhijith");

    //Click to focus
    await fullname.click();

    for(let i = 1;i <= 6; i++)
    {
        await page.keyboard.press('Shift+ArrowLeft');       //move curser left 6 times (selecting characters)
    }

    await page.keyboard.press('Control+C');     //copy selected text
    await page.keyboard.press('Backspace');     //Delete the selected text
    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+V');
    await page.waitForTimeout(2000);
})

test.only("Select First Word",async({page})=>{

    //Locate full name textbox using placeholder
     const fullname = await page.getByPlaceholder('Enter your full name');
    //Type text into field
    await fullname.fill("Malavika Abhijith");

    //Click to focus
    await fullname.click();

    await page.keyboard.down('Home');       //Move curser to the begining of the line
    await page.keyboard.up('Home');
    //await page.keyboard.down('Shift');

    for(let i = 1;i <= 8; i++)
    {
        await page.keyboard.press('Shift+ArrowRight');       //move curser left 8 times (selecting characters)
    }

    await page.keyboard.press('Control+C');     //copy selected text
    await page.keyboard.press('Backspace');     //Delete the selected text
    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+V');
    await page.waitForTimeout(2000);
})

