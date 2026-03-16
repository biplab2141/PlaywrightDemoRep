import {test, expect} from '@playwright/test';

test('Validate java script alert', async ({page}) =>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    
    page.on('dialog', async dialog =>{

        console.log(dialog.message());

        dialog.accept();

    })

    await page.locator('#alertBtn').click();

    await page.waitForTimeout(8000);

    await page.close();


})