import { test } from "@playwright/test";

import { CalculatePage } from "../pages/calculate-page";

test("monthly payment calculation with incorrect amount and period", async ({page}) => {
  const calculatePage = new CalculatePage(page);
  await calculatePage.open();
  await calculatePage.checkInnerComponents();
  await calculatePage.fillForm(500, 24);
  await calculatePage.checkAppearedErrorCalculate(true);
  await calculatePage.applyForLoanBut();
  await calculatePage.applyNow();
});
test("Error calculate with incorrect amount ", async ({ page}) => {
  const calculatePage = new CalculatePage(page);
  await calculatePage.open();
  await calculatePage.checkInnerComponents();
  await calculatePage.fillForm(56, 36);
  await calculatePage.checkAppearedErrorCalculate(false);
});

test("Login", async ({ page }) => {
  const calculatePage = new CalculatePage(page);
  await calculatePage.open();
  const popupContainer = await calculatePage.applyNow();
  await popupContainer.checkInnerComponents();
  await popupContainer.logIn("tom", "rtufccxx");
  await popupContainer.checkContinueFinalBut();
  await popupContainer.checkSuccessPopup();
});
