import {test,expect} from "@playwright/test"
test("iam trying",async({page})=>{
 await page.goto("https://www.google.com/")
 await expect(page) .toHaveURL("https://www.google.com/")
 await page.fill("#APjFqb","kumari")
 await page.waitForTimeout(2000)







})