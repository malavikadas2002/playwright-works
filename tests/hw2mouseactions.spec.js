import test, { expect } from "@playwright/test";

test("Drag and Drop", async({page})=>{
    await page.goto("https://testautomationcentral.com/demo/drag_and_drop.html");
    await page.waitForLoadState();

    const drag = await page.locator('xpath = //*[@id="draggable"]');
    const drop = await page.locator('xpath = //*[@id="droppable"]');
    await drag.dragTo(drop);
})