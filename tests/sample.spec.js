import test from "@playwright/test";

test('sample test',async()=>{
    console.log("Sample Test");
});



//npx playwright test    --which executes all files in test folder
//npx playwright test sample.sepc.js     --to run a specific test
//npx playwright test sample.sepc.js --headed --project=chromium           --to run a specific test in chrome browser only