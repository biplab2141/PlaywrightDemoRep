import {test, expect} from '@playwright/test';

test('validate prompt alert', async ({page}) =>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', async dialog =>{

        console.log(dialog.defaultValue());
        expect(dialog.defaultValue()).toContain("Harry Potter");
        console.log(dialog.message());
        dialog.accept("Biplab");

    });

    await page.click('#promptBtn');

    console.log(await page.locator('#demo').textContent());
});