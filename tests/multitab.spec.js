import test from "@playwright/test";

test("Multitab",async({context})=>{

    const page1 = await context.newPage();
    await page1.goto("https://demo.guru99.com/popup.php");

    const [newpage] = await Promise.all([   //Promise.all() - waits for multiple actions/events to complete together
        context.waitForEvent("page"),   //wait for a new page/tab to open
        page1.getByRole('link', { name: 'Click Here' }).click()
    ]);

    //new page - stores the newly opened tab details for further actions.

    //Interacts with the new page

    await newpage.waitForLoadState();   //wait for the full page content to load
    await newpage.locator("input[name='emailid']").fill("abc@gmail.com");   //input[name='emailid'] - tagname[attributename='value']
    await newpage.waitForTimeout(2000);
    await newpage.close();      //close the current tab

    //return back to the original page
    await page1.bringToFront();     //bringToFront() -Brings the original tab to the front of the further actions
    await page1.waitForTimeout(2000);
    const title = await page1.title();
    console.log("Page 1 title is : "+title)
})