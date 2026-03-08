import { Locator, Page } from "@playwright/test";
export class loginPage{
 readonly page : Page;
 readonly userNameInput : Locator;
 readonly passwordInput : Locator;
 readonly loginButton : Locator;
 readonly invalidErrorMessage : Locator;

 constructor(page : Page){
    this.page=page;
    this.userNameInput = this.page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = this.page.getByRole('textbox', { name: 'Password' });
    this.loginButton = this.page.getByRole('button', { name: 'Login' });
    this.invalidErrorMessage = this.page.getByText('Invalid credentials');
    
 }

 async goToLoginPage(){
    await this.page.goto(`${process.env.url}/web/index.php/auth/login`);
 }

 async sucessfulLogin(username : string, password : string){
    await this.userNameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
 }
 async isLoginButtonVisible(){
    return await this.loginButton.isVisible();
 }
   async getInvalidErrorMessage(){
      return await this.invalidErrorMessage.textContent();
   }

}