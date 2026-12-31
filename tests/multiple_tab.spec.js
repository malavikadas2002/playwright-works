import test from "@playwright/test";

test("Multiple tab", async({page, context})=>{      //context is used to open multiple tabs in single browser window

    await page.goto("https://www.facebook.com");
    const title = await page.title();
    console.log("Title of the page is: "+title);

    const page2 = await context.newPage();  //to open another tab in the same browser window
    await page2.goto("https://www.google.com");
    const googletitle = await page2.title();
    console.log("Title of the new page is: "+googletitle);

    await page2.close();    //close the second tab
})