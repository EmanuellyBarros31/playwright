const { test, expect } = require('@playwright/test');

test.use({ launchOptions: { slowMo: 1000 } });

test('login no google', async ({ page }) => {

    const urlLogin = 'https://www.roblox.com/pt/login';

    await page.goto(urlLogin);

    const inputEmail = page.locator('#login-username');
    
    await inputEmail.fill('barrosemanuelly338@gmail.com');


    const inputSenha = page.locator('#login-password');


    await inputSenha.fill('Manu@1310');

   await page.waitForTimeout(5000);
    await page.screenshot({ path: 'conta_roblox.png', fullPage: true });
});