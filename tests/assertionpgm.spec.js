import {test, expect} from "@playwright/test";

test.beforeEach(async ({page})=> {      //test.beforeEach is used to run this block of code before every test function(It is called hook, similar to BeforeMethod in TestNG)
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details&");
});

//Auto Retrying Assertions

test("URL Verification", async({page})=>{
    await expect(page).toHaveTitle("Rediffmail Free Unlimited Storage");
});

test("Checkbox is checked",async({page})=>{
    await expect(page.getByRole("radio",{name: "Male" , exact:true})).toBeChecked;
});

test ("Create my account button is disabled", async({page})=>{
    await expect(page.locator("#Register")).toBeDisabled();
});

test("Create my account button is enabled", async({page})=>{
    await expect(page.locator("#Register")).toBeEnabled();
});

test("Field Editable", async({page})=>{
    await expect(page.getByPlaceholder("Enter your full name")).toBeEditable();
});

test("logo visibility", async({page})=>{
    await expect(page.getByTitle("Rediffmail")).toBeVisible();
});

//test.only ->runs only the selected tests, and test.skip- Skips the selected tests
//npx playwright test assertionpgm.spec.js --headed --project=chromium      -> to run the test

//Non Retrying Assertions

test("Non Retrying Assertions", async()=>{
    //toBe() -> checks for an exact match, case sensitive
    let ab = "Welcome";
    expect(ab).toBe("Welcome");

    //toBeFalsy() -> value should be null/undefined/false//0
    let falsevalue = null;
    expect(falsevalue).toBeFalsy();

    //toBeTruthy() -> value should not be null/undefined/false//0
    let password = "abc";
    expect(password).toBeTruthy();

    //toBeNull() -> value should be exactly null
    let nullvalue = null;
    expect(nullvalue).toBeNull();

    //toContain() -> String should contain a substring(case sensitive)
    let message = "account successfully created";
    expect(message).toContain("created");



})