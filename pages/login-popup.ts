import { expect, Locator, Page } from '@playwright/test'

    export class popupContainer {
    readonly page: Page;
    readonly usernameField: Locator;
    readonly passwordField: Locator;
    readonly continueButton: Locator;
    readonly finalPage: Locator;
    readonly continueFinalBut: Locator;
    readonly successPopup: Locator;

    constructor(page: Page) {
        this.page = page;
        this.continueButton = page.getByTestId('login-popup-continue-button');
        this.usernameField = page.getByTestId('login-popup-username-input');
        this.passwordField = page.getByTestId('login-popup-password-input');
        this.finalPage = page.locator('FinalPage');
        this.continueFinalBut = page.getByTestId('final-page-continue-button');
        this.successPopup = page.locator('.popup-container');
    }
    async checkInnerComponents(): Promise<void> {
        await expect(this.usernameField).toBeVisible();
        await expect(this.passwordField).toBeVisible();
        await expect(this.continueButton).toBeDisabled();

    }
    async logIn(username: string, password: string) {
        await this.usernameField.fill(username)
        await this.passwordField.fill(password)
        await this.continueButton.click()
        await expect(this.page).toHaveURL('https://loan-app.tallinn-learning.ee/loan-decision');
    }
    async checkContinueFinalBut(): Promise<void> {
        await expect(this.continueFinalBut).toBeEnabled();
        await this.continueFinalBut.click();
    }
    async checkSuccessPopup(): Promise<void> {
        await expect(this.successPopup).toBeVisible();
    }

}