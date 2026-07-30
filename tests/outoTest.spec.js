

import { test, expect } from '@playwright/test';

const BASE_URL = 'https://test.netlify.app/'

const validUser = {
  name: 'משה או שה',
  email: `test.${Date.now()}@example.com`,
  phone: '0501234567',
  company: 'Test Company Ltd',
  website: 'https://www.test.co.il/',
  employees: '51-500'
};

test.describe('Contact Form Automation',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(BASE_URL); 

    })
    test('should submit form successfully with valid data', async({page})=>{
        await test.step('Fill out contact form' ,async ()=>{
            
            await page.locator('#name').fill(validUser.name)
            await page.locator('#email').fill(validUser.email)
            await page.locator("#phone").fill(validUser.phone)
            await page.locator("#company").fill(validUser.company)
            await page.locator("#website").fill(validUser.website)
            await page.selectOption('#employees',validUser.employees)
        })
        
        await test.step('Verify form values before submission',async ()=>{
            await expect(page.locator('#name')).toHaveValue(validUser.name)
            await expect(page.locator('#email')).toHaveValue(validUser.email)
            await expect(page.locator("#phone")).toHaveValue(validUser.phone)
            await expect(page.locator("#company")).toHaveValue(validUser.company)
            await expect(page.locator('#website')).toHaveValue(validUser.website)
            await expect(page.locator('#employees')).toHaveValue('51-500')
            
        })
        
        
        await page.screenshot({ path: `screenshots/before-submit-${Date.now()}.png`, fullPage: true });
        
        
        await test.step('Submit and verify success',async()=>{
  
                await page.getByRole('button', { name: 'Request a call back' }).click({ timeout: 15000, force: false });
                await page.waitForURL('**/thank-you*',{ timeout: 15000 })
         
            await expect(page).toHaveURL(/.*thank-you.*/);
            console.log('Successfully reached the thank you page!');
        })
        })

});