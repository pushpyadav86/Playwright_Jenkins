import { Locator, Page, expect } from "@playwright/test";
export class dashboardPage{
    readonly page : Page;
    readonly dashboardHeader : Locator;
    readonly userMenu : Locator;
    readonly logoutButton : Locator;    
    readonly adminMenu : Locator;

    constructor(page : Page){
        this.page=page;
        this.dashboardHeader = this.page.getByRole('heading', { name: 'Dashboard' }); 
        this.userMenu = this.page.locator(".oxd-userdropdown-name");
        this.logoutButton = this.page.getByRole('menuitem', { name: 'Logout' }); 
        this.adminMenu = this.page.getByRole('link', { name: 'Admin' });

    }   
    async isDashboardHeaderVisible(){
        return await this.dashboardHeader.isVisible();
    }   
    async userMenuClick(){
        await this.userMenu.click();
        // await this.logoutButton.click();
    }
    async logout(){
        await this.logoutButton.click();
    }

    async getDashboardTitleText(){
        // page.title() returns a string promise; use it directly or perform assertions externally.
        return await this.page.title();
    }

    // helper that asserts title contains expected text
    async expectTitleContains(expected: string) {
        await expect(this.page).toHaveTitle(new RegExp(expected));
    }

    async navigateToAdmin(){
        await this.adminMenu.click();
    }

}
