import test, { expect } from "@playwright/test";

test.use({viewport:{width:1536,height:730}})

test ("maximize",async({page})=>{
    console.log(await page.viewportSize().width);
    console.log(await page.viewportSize().height);

    await page.goto("https://www.facebook.com/");
})