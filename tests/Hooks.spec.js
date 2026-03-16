import {test, expect} from '@playwright/test';
import { beforeEach } from 'node:test';

test.beforeAll(async ({page}) => {

    await page.goto('');

})

test('validation hooks in playwright', async () =>{


}) 

test.afterAll(async ({page}) => {
    await page.close();
})

test('validation hooks in playwright', async () =>{


}) 

test.afterAll(async ({page}) => {
    await page.close();
})