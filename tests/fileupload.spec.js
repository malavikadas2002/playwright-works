import test, { expect } from "@playwright/test";

test("File Upload", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.mouse.wheel(0,2000);     // used to scroll down the website

    const single = await page.locator('#singleFileInput');
    await single.setInputFiles('C:\\Users\\kkabh\\Downloads\\Malavika_T (3).pdf');
    await page.waitForTimeout(3000);

    const multiple = await page.locator('#multipleFilesInput');
    await multiple.setInputFiles([
        'C:\\Users\\kkabh\\Downloads\\Malavika_T (3).pdf',
        'C:\\Users\\kkabh\\Downloads\\Malavika_T (4).pdf'
    ])  //for uploading multiple files array is used to give paths
    await page.waitForTimeout(2000);
})