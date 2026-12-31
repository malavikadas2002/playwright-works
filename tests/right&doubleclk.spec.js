import test, { expect } from "@playwright/test";

test("Double and Right click", async({page})=>{
    await page.goto("https://demoqa.com/buttons");
    await page.waitForLoadState();

    //---DOUBLE CLICK---
    const doubleclick = await page.locator('xpath = //*[@id="doubleClickBtn"]');
    doubleclick.dblclick();

    await expect (page.locator('#doubleClickMessage')).toHaveText("You have done a double click");
    await page.waitForTimeout(2000);

    //---RIGHT CLICK---
    await page.locator('#rightClickBtn').click({button:"right"});
    await expect(page.locator('xpath = //*[@id="rightClickMessage"]')).toHaveText("You have done a right click");
    await page.waitForTimeout(2000);

    //---Click(ID is dynamic)
    await page.getByRole('button',{name:'Click Me', exact:true}).click();

});