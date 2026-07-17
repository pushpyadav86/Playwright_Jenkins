import {expect, test} from "../fixtures/common-fixtures.ts";
import testData from "../test_data/loginData.json";
test.describe('Login Tests', () => {
    test.use({ storageState: '' });
    test.only('TC_01_Successful Login',{
        tag: ['@smoke', '@regression'],
        annotation: {
            type: 'description',
            description: 'This test verifies that a user can login successfully with valid credentials.'
        }
    }, async ({page, loginPage, dashboardPage }) => {  
        await loginPage.goToLoginPage();
        await loginPage.sucessfulLogin(testData.TC_01.username, testData.TC_01.password);
        // await loginPage.page.waitForURL(`${process.env.url}web/index.php/dashboard/index`);
        // expect(loginPage.page.url()).toContain(testData.TC_01.dashboard);
        const dashboardTitle = await dashboardPage.getDashboardTitleText();
        expect(dashboardTitle).toContain(testData.TC_01.title);
        await expect(dashboardPage.dashboardHeader).toBeVisible();
    });

    test('TC_02_Logout Test',{
        tag: ['@smoke', '@regression'],
        annotation: {
            type: 'description',
            description: 'This test verifies that a user can logout successfully after logging in with valid credentials.'
        }
    }, async ({ loginPage, dashboardPage }) => {  
        await loginPage.goToLoginPage();
        await loginPage.sucessfulLogin(testData.TC_02.username, testData.TC_02.password);
        await expect(dashboardPage.dashboardHeader).toBeVisible();
        await dashboardPage.userMenuClick();
        await dashboardPage.logout();
        // await loginPage.page.waitForURL(`${process.env.url}web/index.php/auth/login`);
        expect(loginPage.page.url()).toContain(testData.TC_02.login);
        await expect(loginPage.loginButton).toBeVisible();
    });

    test('TC_03_invalid Login Test',{
        tag: ['@smoke', '@regression'],
        annotation: {
            type: 'description',
            description: 'This test verifies that a user cannot login with invalid credentials.'
        }
    }, async ({ loginPage }) => {  
        // make sure we're on the login page
        await loginPage.goToLoginPage();

        // use wrong password from the data file
        await loginPage.sucessfulLogin(testData.TC_03.username, testData.TC_03.wrongPassword);

        // the login button should still be visible after failed attempt
        await expect(loginPage.loginButton).toBeVisible();

        const errorMessage = await loginPage.getInvalidErrorMessage();
        expect(errorMessage).toBe('Invalid credentials');
    });

})
