
const { test, expect } = require('@playwright/test');

test('Search, filter products and proceed to checkout', async ({ page }) => {

    test.setTimeout(180000);

    // Step 1: Open website
    await page.goto('https://www.automationexercise.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    console.log('Step 1: Website opened successfully');
    await page.waitForTimeout(4000);

    // Step 2: Open Products page
    await page.locator('a[href="/products"]').click();

    await expect(page).toHaveURL(/products/);

    console.log('Step 2: Products page opened');
    await page.waitForTimeout(4000);

    // Step 3: Search for a product
    await page.locator('#search_product').fill('Blue Top');

    await page.waitForTimeout(3000);
    await page.locator('#submit_search').click();

    console.log('Step 3: Searching for Blue Top');
    await page.waitForTimeout(5000);

    // Step 4: Verify search results
    const products = page.locator('.productinfo');

    await expect(products.first()).toBeVisible();

    const productNames = await page.locator('.productinfo p').allInnerTexts();

    console.log('Search Results:');

    for (const name of productNames) {
        console.log(name);
    }

    await page.waitForTimeout(4000);

    // Step 5: Apply brand filter
    await page.locator('a[href="/brand_products/Polo"]').click();

    await expect(page).toHaveURL(/brand_products\/Polo/);

    console.log('Step 4: Polo brand filter applied');
    await page.waitForTimeout(5000);

    // Step 6: Verify brand-filtered results
    await expect(page.locator('.title')).toContainText('Brand');

    const brandProducts = page.locator('.productinfo');

    await expect(brandProducts.first()).toBeVisible();

    console.log('Step 5: Brand-filtered products displayed');
    await page.waitForTimeout(4000);

    // Step 7: Verify price range
    const priceRange = { min: 0, max: 1000 };

    const prices = await page.locator('.productinfo h2').allInnerTexts();

    console.log('Step 6: Checking product prices');

    let matchingProducts = 0;

    for (const priceText of prices) {
        const price = Number(priceText.replace(/[^\d.]/g, ''));

        if (price >= priceRange.min && price <= priceRange.max) {
            matchingProducts++;
            console.log('Matching price: ' + priceText);
        }
    }

    expect(matchingProducts).toBeGreaterThan(0);

    console.log('Step 7: Price range verification completed');

    await page.waitForTimeout(4000);

    // Step 8: Add a product to cart
    const firstProduct = page.locator('.productinfo').first();

    await firstProduct.locator('a.add-to-cart').click();

    console.log('Step 8: Product added to cart');
    await page.waitForTimeout(2000);

    // Step 9: Continue shopping popup
    await page.getByRole('button', { name: 'Continue Shopping' }).click();

    await page.waitForTimeout(2000);

    // Step 10: Open shopping cart
    await page.locator('a[href="/view_cart"]').first().click();

    await expect(page).toHaveURL(/view_cart/);

    console.log('Step 9: Shopping cart opened successfully');
    await page.waitForTimeout(3000);

    // Step 11: Verify cart product
    const cartProducts = page.locator('#cart_info_table .cart_description');

    await expect(cartProducts.first()).toBeVisible();

    const cartProductName = await cartProducts.first().innerText();

    console.log('Product in cart: ' + cartProductName);

    console.log('Step 10: Cart product verified successfully');

    await page.waitForTimeout(2000);

    // Step 12: Proceed to checkout
    await page.locator('.check_out').click();

    console.log('Step 11: Checkout button clicked');
    await page.waitForTimeout(3000);

    // Step 13: Verify checkout page
    await expect(page.locator('#checkoutModal')).toBeVisible();

    console.log('Step 12: Checkout page/modal opened successfully');

    console.log('---------------------------------------');
    console.log('TEST COMPLETED SUCCESSFULLY');
    console.log('---------------------------------------');

});
