import {test, expect} from '@playwright/test';

test('Validate date picker', async ({page}) =>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const day="23";
    const mon='January';
    const year=2020;
    await page.click('#datepicker');
    let flag=false;

    while(true)
    {
        
        while(await page.locator('//span[@class="ui-datepicker-year"]').textContent()==year)
        {
            console.log(await page.locator('//span[@class="ui-datepicker-year"]').textContent());
            
            if(await page.locator('//span[@class="ui-datepicker-month"]').textContent()===mon)
            {
                 console.log(await page.locator('//span[@class="ui-datepicker-month"]').textContent());
                 await page.waitForTimeout(3000);
                 await page.locator("//td[@data-handler='selectDay']/a[text()='"+day+"']").click();
                 flag=true;
            }

            if(!flag)
            {
                await page.click('//span[@class="ui-icon ui-icon-circle-triangle-w"]');
            }

            if(flag)
            {
                break;
            }

        }

        if(!flag)
        {
             await page.click('//span[@class="ui-icon ui-icon-circle-triangle-w"]');
        }

        if(flag)
        {
            break;
        }
        
    }

    await page.waitForTimeout(5000);


    
});