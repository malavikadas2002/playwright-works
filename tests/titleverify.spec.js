import {test,expect} from "@playwright/test";

test("title verification",async({page})=>{
await page.goto("https://www.facebook.com/");
const actual_title = await page.title();
console.log("Title of the page is "+actual_title);

await expect(page).toHaveTitle("Facebook – log in or sign up")
})










//to run this program :- npx playwright test titleverify.spec.js --headed --project=chromium 