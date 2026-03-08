import {expect, test} from "../fixtures/common-fixtures.ts";

test('TC_01_Successful Login', async ({ page, loginPage, dashboardPage, commonUtils }) => { 
    const decryptedUsername = commonUtils.decryptData(process.env.User_Name!);
    const decryptedPassword = commonUtils.decryptData(process.env.Password!);
    await loginPage.goToLoginPage();
    await loginPage.sucessfulLogin(decryptedUsername, decryptedPassword); 
    await page.waitForURL(process.env.url +'/web/index.php/dashboard/index');
    await expect(dashboardPage.dashboardHeader).toBeVisible();
    await page.context().storageState({ path: 'playwright/.auth/storageState.json' });
});