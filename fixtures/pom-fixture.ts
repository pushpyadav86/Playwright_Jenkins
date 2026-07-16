import { test as baseTest} from "@playwright/test";    
import { dashboardPage } from "../pages/dashboardPage.ts";
import { loginPage } from "../pages/loginPage.ts";
import { adminPage } from "../pages/adminPage.ts";
type POMFixture = {
    loginPage : loginPage;
    dashboardPage : dashboardPage;
    adminPage : adminPage;
}
export const test = baseTest.extend<POMFixture>({
    loginPage : async ({ page }, use) => {
        // const login = new loginPage(page);  
        await use(new loginPage(page));
    },
    dashboardPage : async ({ page }, use) => {
        // const dashboard = new dashboardPage(page);  
        await use(new dashboardPage(page));
    },
    adminPage : async ({ page }, use) => {
        // const admin = new adminPage(page);  
        await use(new adminPage(page));
    }
})