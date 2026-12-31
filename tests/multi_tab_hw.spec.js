import test from "@playwright/test";

test("Multitab",async({context})=>{

    const page1 = await context.newPage();
    await page1.goto("https://demo.automationtesting.in/Windows.html");

    const [newpage] = await Promise.all([   //Promise.all() - waits for multiple actions/events to complete together
        context.waitForEvent("page"),   //wait for a new page/tab to open
        page1.locator('button:visible').click()
    ]);

    //new page - stores the newly opened tab details for further actions.

    //Interacts with the new page

    await newpage.waitForLoadState();   //wait for the full page content to load
     const title_page2 = await newpage.title();
    console.log("Page 2 title is : "+title_page2)
    await newpage.close();      //close the current tab

    //return back to the original page
    await page1.bringToFront();     //bringToFront() -Brings the original tab to the front of the further actions
    await page1.waitForTimeout(2000);
    const title = await page1.title();
    console.log("Page 1 title is : "+title)
})