import { Locator, Page, expect } from "@playwright/test";
export class adminPage{
    readonly page : Page;
    readonly adminHeader : Locator;
    readonly userNameSearchBox : Locator;
    readonly searchButton : Locator;
    readonly tableUsernameCells : Locator;

    constructor(page : Page){
        this.page=page;
        this.adminHeader = this.page.locator('div.oxd-topbar-header > div.oxd-topbar-header-title > span');    
        this.userNameSearchBox = this.page.locator("[class='oxd-layout-context'] div [class='oxd-input oxd-input--active']");
        this.searchButton = this.page.getByRole('button', { name: 'Search' });
        this.tableUsernameCells = this.page.locator("[class='oxd-table-row oxd-table-row--with-border']> div:nth-child(2)"); //    div.oxd-table-body > div > div >div

    }
    
    async click_userSearch(){
        await this.userNameSearchBox.click();
    }
    async enter_userName(username : string){
        await this.userNameSearchBox.fill(username);
    }   
    async click_searchButton(){
        await this.searchButton.click();
    }
    async tableContainsText(expectedText : string){
        // await expect(this.page.getByText(expectedText)).toBeVisible(); [class='oxd-table-row oxd-table-row--with-border']> div:nth-child(2)
        await expect(this.tableUsernameCells).toContainText(expectedText);
    }
    async cellContainsText(expectedText : string){
        const cells = await this.tableUsernameCells.all();
        for (let i = 0; i < cells.length; i++) {
            const cellText = await cells[i].textContent();
            console.log(`Cell ${i} text: ${cellText}`); // Debugging log
            if (cellText && cellText.includes(expectedText)) {
                return true; // Found the expected text in a cell
            }
        }
        return false; // Expected text not found in any cell
    }
}