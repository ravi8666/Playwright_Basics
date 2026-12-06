
const { test, expect } = require('@playwright/test');

test('Login to SauceDemo with valid credentials', async ({ page }) => {

    // Navigate to the application
    await page.goto('https://www.saucedemo.com/');

    // Enter username
    await page.locator('#user-name').fill('standard_user');

    // Enter password
    await page.locator('#password').fill('secret_sauce');

    // Click on Login button
    await page.locator('#login-button').click();

    // Verify successful login
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    // Verify Products heading
    await expect(page.locator('.title')).toHaveText('Products');

});


/*you can run the test using the command: npm run runner1
you can configure n number of test runners in the scripts section of package.json file.
*/