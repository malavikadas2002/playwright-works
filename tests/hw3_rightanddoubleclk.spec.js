import test, { expect } from "@playwright/test";

test.beforeEach("Drag and Drop", async({page})=>{
    await page.goto("https://demo.guru99.com/test/simple_context_menu.html");
    await page.waitForLoadState();
});

    //Right Click
    test("Right Click", async({page})=>{
         const rightclickbtn = await page.locator('xpath =//*[@id="authentication"]/span');
         await rightclickbtn.click({button:"right"});
         page.on('dialog', async dlg =>{
            console.log(dlg.message());
            await page.waitForTimeout(2000);
            await dlg.accept();
         })
         const editbtn = await page.locator('xpath = //*[@id="authentication"]/ul/li[1]/span');
         await editbtn.click();
         await page.waitForTimeout(2000);

    })

//doubleclick
    test("Double Click", async({page})=>{
        page.on('dialog',async dlg =>{
           expect(dlg.type()).toContain("alert")   //used to verify that the popup is simple alert or not
           console.log(dlg.message());       //print alert message
           expect(dlg.message()).toContain("You double clicked me.. Thank You..");   //verify alert text
           await page.waitForTimeout(2000);
           await dlg.accept();
        })
        const doubleclkbtn = await page.locator('xpath = //*[@id="authentication"]/button');
        await doubleclkbtn.dblclick()
    });