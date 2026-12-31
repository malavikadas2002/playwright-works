import test, { expect } from "@playwright/test";

test.beforeEach(async({page})=>{
    await page.goto("https://rishiherbalindia.linker.store/");
})

test("Rishi Herbs" , async({page})=>{

    //Title verification
    const actual_title = await page.title();
    console.log("Title of the page is "+actual_title);
    await expect(page).toHaveTitle("Rishi Herbal India")

    //Logo Visibility
    const logo = await page.getByTitle('Rishi Herbal India-logo');
    await expect(logo).toBeVisible();
    console.log("Logo is Visible");

    //Search Shampoo
    const searchbar = await page.locator('[name="query"]').fill('Shampoo');
    const searchicon = await page.locator('xpath=//*[@id="search"]/span/button').click();
    await page.waitForTimeout(2000);

    //Verify Search text
    const searchtext = await page.getByPlaceholder('Search Product').inputValue();
    console.log("Text Enterred = "+searchtext);
    await expect(await page.getByPlaceholder('Search Product')).toHaveValue("Shampoo");

    //sort
    const sort = await page.locator('xpath = //*[@id="input-sort"]');
    await sort.selectOption({index : 3});

    //Add product to cart
    const cart = await page.locator("//div[@class='product-block product-thumb transition prod-id-5598067']//div[@class='caption']//span[@class='hidden-xs hidden-sm hidden-md'][normalize-space()='Add to Cart']").click();
    await page.waitForTimeout(3000);
})