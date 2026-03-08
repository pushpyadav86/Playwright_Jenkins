import {expect, test} from "../fixtures/common-fixtures.ts";
import commonUtils from "../utils/CommonUtils.ts";

test.skip('TC_05_Validate Encrypted Password', async ({page, loginPage, dashboardPage, commonUtils}) => {


    // const secretKey = "Test123a";
    const originalUsername = "Admin";
    // const originalPassword = "admin123";
    // const encryptedUsername = utils.encryptData(originalUsername);
    // const decryptedUsername = utils.decryptData(process.env.username!);  
    commonUtils.encryptData(originalUsername);
    // const decryptedUserName= commonUtils.decryptData(process.env.User_Name!);
    // const encryptedPassword = utils.encryptData(originalPassword);
    // const decryptedPassword = commonUtils.decryptData(process.env.Password!);  
    // console.log("Encrypted Username:", process.env.username);
    // console.log("Decrypted Username:", decryptedUsername);
    // console.log("Encrypted Password:", encryptedPassword);
    // console.log("Decrypted Password:", decryptedPassword);

    // await loginPage.goToLoginPage();
    // await loginPage.sucessfulLogin(decryptedUserName, decryptedPassword); 
    // await page.waitForURL(process.env.url +'/web/index.php/dashboard/index');
    // await expect(dashboardPage.dashboardHeader).toBeVisible();


});