import {test, expect} from '@playwright/test';

test('Validate conformation alert', async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', async dialog =>{

        expect(dialog.type()).toContain('confirm');
        console.log(dialog.message());
        dialog.accept();

    });

    await page.click('#confirmBtn');

});