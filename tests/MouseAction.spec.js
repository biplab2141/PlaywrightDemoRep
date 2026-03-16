import {test,expect} from '@playwright/test';

test('Mouse action test', async ({page}) =>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.dblclick('//button[text()="Copy Text"]');

    //await expect(await page.locator('#field2')).toHaveText("Hello World!"); 

    await page.hover("//div[@class='dropdown']/button");

    const sourceElement = await page.locator('#draggable p');
    const destElement = await page.locator('#droppable');

    await sourceElement.dragTo(destElement);

    await page.waitForTimeout(5000);

})