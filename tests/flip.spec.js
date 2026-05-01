import { test, expect } from '@playwright/test';

test('Flipkart Search Flow', async ({ page, context }) => {

  await page.goto("https://www.flipkart.com/");

  await page.click('button:has-text("✕")');

  await page.fill('input[name="q"]', "iphone 15");
  await page.keyboard.press('Enter');

  await page.waitForSelector('div._1YokD2');

  const products = page.locator('div._4rR01T');

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    products.first().click()
  ]);

  await newPage.waitForLoadState();

  let price = await newPage.locator('div._30jeq3').textContent();
  console.log(price);

});