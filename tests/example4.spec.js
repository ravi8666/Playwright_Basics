import {test} from '@playwright/test';

test('my 1st test',async ({page}) =>{
    await page.goto('https://www.saucedemo.com/');

//by ID
page.locator('#user-name');

//by tagname
page.locator('input');

//by classname
page.locator('.input_error');
page.locator('.form_input');

//by attribute
page.locator('[class="input_error form_input"]');

//by multiple attributes
page.locator('#user-name.form_input[placeholder="Username"]');

//by text
page.locator(':text("log")');
page.locator(':has-text("log")');
page.locator(':text-is("login")');

});

/*
command is returining a promise
its mandatory to have await
if we have await then we need to make the function as async
*/