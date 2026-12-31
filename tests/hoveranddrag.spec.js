import test, { expect } from "@playwright/test";

test("Mouse Hover and Drag and Drop",async({page})=>{
    await page.goto("https://webdriveruniversity.com/Actions/index.html");
    await page.waitForLoadState();

    const mouse_hover = await page.locator('xpath = //*[@id="div-hover"]/div[1]/button').hover();
    //await expect(mouse_hover).toContain("Hover Over Me First!");
    await page.waitForTimeout(3000);

    const src = await page.locator('#draggable');
    const dest = await page.locator('#droppable');
    await src.dragTo(dest);
    await page.waitForTimeout(3000);

    const double_click = await page.locator('#double-click').dblclick();
    //await expect(double_click).toContain("Double Click Me!");

})