import { test, expect } from '@playwright/test';

test.describe.configure({ mode: 'parallel' });

test.describe.parallel('basic navigation', () => {
  test('Login', async ({ page }) => {
    await page.goto('https://demoblaze.com/');
    const title = await page.title();

    await page.waitForTimeout(3000);

    console.log('Title is : ', title);

    const allItem = await page.$$("//h4[@class='card-title']/a");

    console.log('Total Item : ', allItem.length);

    for (const item of allItem) 
    {
      console.log(await item.textContent());
    }

  });

});