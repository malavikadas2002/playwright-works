import test from "@playwright/test";

test("Iframe handling", async({page})=>{
    await page.goto("https://vinothqaacademy.com/iframe/");
    await page.waitForLoadState();

    const allframes = await page.frames();      //get all frames on the page
    console.log("Total number of frames = "+allframes.length);      //to find number of frames
    
    for(let f of allframes)
    {
        console.log("Frame name = "+f.name());  //to print the name of the frames
        console.log("Frame URL = "+f.url());    //to print the url of the frames
          await page.waitForTimeout(2000);
    }

    //frame - access the iframe using name or url
    const firstframe = await page.frame("employeetable");       //frame - is used to locate a specific frame by it's name
    
    //const firstframe = await page.frame({url:"https://vinothqaacademy.com/webtable/"});   //frame also can be used to locate a frame by it's url also

    await firstframe.locator("#nameInput").fill("abcd");    //fill name inside the first frame
    await page.waitForTimeout(2000);

    //frameLocator() - used to locate an iframe using ID/xpath
    //const firstf = await page.frameLocator('xpath = //*[@id="main"]/div[2]/div[1]/div/div/div/div/div/div/iframe[1]');
    // firstf.locator('#nameInput').fill('admin');
    // await page.waitForTimeout(2000);
});