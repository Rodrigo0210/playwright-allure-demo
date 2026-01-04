import { expect, Locator, Page } from "@playwright/test";

class LoggedInPage {

    //define selectors
    private readonly successMessage: Locator;
    private readonly welcomeMessage: Locator;

    constructor(page: Page) {
        //initialize selectors
        this.successMessage = page.locator('//h1[@class="post-title"]');
        this.welcomeMessage = page.locator('//div[@class="post-content"]/p/strong');
    }

    async validateSuccessfulLogin(scsMesgm : string, welcomeMesgm: string) {
        expect(await this.successMessage.textContent()).toContain(scsMesgm);
        expect(await this.welcomeMessage.textContent()).toContain(welcomeMesgm);
    }

}

export default LoggedInPage;