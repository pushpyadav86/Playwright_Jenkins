import {expect, test} from "../fixtures/common-fixtures.ts";
import testData from "../test_data/loginData.json";
test.describe('Admin Module Tests', () => {

    test('TC_04_Verify Admin Page Access',{
        tag: ['@smoke', '@regression'],
        annotation: {
            type: 'description',
            description: 'This test verifies that a user can access the admin page after logging in with valid credentials.'
        }
    }, async ({ page, loginPage,dashboardPage, adminPage }) => { 
        await loginPage.goToLoginPage();
        expect(loginPage.page.url()).toContain(testData.TC_04.dashboard);
        await dashboardPage.navigateToAdmin();
        expect(adminPage.adminHeader).toBeVisible();
        await adminPage.enter_userName(testData.TC_04.userName);
        await adminPage.click_searchButton();
        expect(await page.getByText('(1) Record Found')).toBeVisible();
        //  await adminPage.click_searchButton();
        // const isFound = await adminPage.cellContainsText(testData.TC_04.userName);
        
        // expect(isFound).toBe(true);
    });   

})
