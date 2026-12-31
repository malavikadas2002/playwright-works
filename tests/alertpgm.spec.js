import test, { expect } from "@playwright/test";
import { link } from "node:fs";

test.beforeEach(async({page})=>{
await page.goto("https://demo.automationtesting.in/Alerts.html");
});

test("Simple alert", async({page})=>{
    
    //in playwright, handle alert boxes before it displays
    page.on('dialog',async dlg =>{
        //console.log(dlgg.type());         //used to print alert type
        expect(dlg.type()).toContain("alert")   //used to verify that the popup is simple alert or not
       // console.log(dlg.message());       //print alert message
       expect(dlg.message()).toContain("I am an alert box!");   //verify alert text
       await page.waitForTimeout(2000);
       await dlg.accept();
    })
    //click the button to display an alert
    await page.getByRole("button",{name : "click the button to display an alert box"}).click();
});

//confirm alert

test("Confirmation alert", async({page})=>{
    await page.getByRole("link",{name : "Alert with OK & Cancel "}).click();
    page.on('dialog',async dlg =>{
        //listen and handle popup
        expect(dlg.type()).toContain("confirm")   //used to verify type of alert - confirm or not
        console.log(dlg.message());       //print alert message
        expect(dlg.message()).toContain("Press a Button !");   //verify alert text
        await page.waitForTimeout(2000);
        dlg.accept();
    })
    //click the button to display an alert
    await page.getByRole("button",{name : "click the button to display a confirm box"}).click();
    await expect(page.locator("#demo")).toHaveText("You pressed Ok");       //verify popup text after clicking ok
});

//prompt alert

let inputvalue = "Malavika";
test("Prompt alert", async({page})=>{
    await page.getByRole("link",{name : "Alert with Textbox"}).click();

    page.on('dialog',async dlg =>{
        //listen and handle popup
        expect(dlg.type()).toContain("prompt")   //used to verify type of alert - prompt or not
        console.log(dlg.message());       //print alert message
        expect(dlg.message()).toContain('Please enter your name');   //verify popup text
        await page.waitForTimeout(2000);
        await dlg.accept(inputvalue);
    })
    //click the button to display an alert
    await page.getByRole("button",{name : "click the button to demonstrate the prompt box"}).click();
    await expect(page.locator("#demo1")).toHaveText(`Hello ${inputvalue} How are you today`);       //verify popup text after clicking ok
});