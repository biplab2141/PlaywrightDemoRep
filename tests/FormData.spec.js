import {test, expect} from '@playwright/test';
 
test('Login test', async ({page}) =>{
 
await page.goto("https://testautomationpractice.blogspot.com/");
await page.fill('//input[@placeholder="Enter Name"]', "Biplab Mahanta");
await page.fill('//input[@placeholder="Enter EMail"]',"biplabmahanta2141@gmail.com");
await page.fill('//input[@placeholder="Enter Phone"]',"7098086834");
await page.fill('#textarea',"Magarpatta,Pune,Maharastra");
 
await page.locator('#male').check();
await page.locator('//input[@value="monday" ]').check();
await page.locator('#country').selectOption('india');
await page.locator('#colors').selectOption({ index: 2 });
 
await page.waitForTimeout(7000);
 
});