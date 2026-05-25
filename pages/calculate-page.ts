import { expect, Locator, Page } from '@playwright/test'
import {popupContainer} from "./login-popup";

export class CalculatePage {
    readonly page: Page
    readonly url: string = process.env.URL!;
    readonly applyButton: Locator;
    readonly applyForLoanButton: Locator;
    readonly amountField: Locator
    readonly monthField: Locator
    readonly monthlyPayment: Locator
    readonly error: Locator


    constructor(page: Page) {
        this.page = page
        this.applyButton = page.getByTestId('id-small-loan-calculator-field-apply')
        this.applyForLoanButton = page.getByTestId('id-image-element-button-image-2')
        this.amountField = page.getByTestId('id-small-loan-calculator-field-amount')
        this.monthField = page.getByTestId('ib-small-loan-calculator-field-period')
        this.monthlyPayment = page.getByTestId('ib-small-loan-calculator-field-monthlyPayment')
        this.error = page.getByTestId('id-small-loan-calculator-field-error')
    }

    async open() {
        await this.page.goto(this.url)
    }

    async checkInnerComponents(): Promise<void> {
        await expect(this.amountField).toBeVisible();
        await expect(this.monthField).toBeVisible();
        await expect(this.applyButton).toBeEnabled();
    }

    async fillForm(amount: number, period: number) {
        await this.amountField.fill(`${amount}`)
        await this.monthField.selectOption(`${period}`)

    }

    async applyForLoanBut(): Promise<void> {
        await this.applyForLoanButton.scrollIntoViewIfNeeded();
        await expect(this.applyForLoanButton).toBeVisible();
    }


    async checkAppearedErrorCalculate(visible: boolean): Promise<void> {
        if (visible) {
            await expect(this.error).not.toBeVisible();
        } else {
            await expect(this.error).toBeVisible()
        }
    }

    async applyNow(): Promise<popupContainer> {
        await this.applyButton.click();
        return new popupContainer(this.page);
    }
}