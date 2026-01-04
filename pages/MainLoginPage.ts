import { expect, Locator, Page } from "@playwright/test";

class MainLoginPage{
    //define locators
    private readonly usernameInput : Locator;
    private readonly passwordInput : Locator
    private readonly loginBtn : Locator;
    private readonly errorMessage : Locator;

    constructor(page: Page){
        //initialize locators
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.loginBtn = page.locator('#submit');
        this.errorMessage = page.locator('#error');
    }

    async login(username: string, password: string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginBtn.click();
    }

    async validateErrorMessage(expectedMessage: string){
        const actualMessage = await this.errorMessage.textContent();
        expect(await this.errorMessage.isVisible()).toBeTruthy();
        expect(actualMessage).toContain(expectedMessage);
    }

}

export default MainLoginPage;