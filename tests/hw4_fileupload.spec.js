import test from "@playwright/test";

test("File Upload", async({page})=>{
    await page.goto("https://demo.automationtesting.in/FileUpload.html");
    const fileupload = await page.locator('#input-4');
    await fileupload.setInputFiles("C:\\Users\\kkabh\\Downloads\\Malavika_T (4).pdf")
    await page.waitForTimeout(3000);
})