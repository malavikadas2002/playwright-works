import test, { expect } from "@playwright/test";

test("Screenshot Pgm", async({page})=>{
    await page.goto("https://keralaproperty.in/");
    await page.screenshot({path:".//screenshot//keralaproperty.png", fullPage:true})    //take screenshot of full page
    const logo = await page.getByRole('img', { name: 'Kerala Property' });
    await logo.screenshot({path:".//screenshot//logoscreenshot.png"});
})