import{test,expect} from "@playwright/test"
test ("online login",async({page})=>{
 await    page.goto("https://demo.contao.org/contao/login")
  await  page.fill("#username","j.smith")
  await page.fill("#password","johnsmith")
  await page.click("#login")
  await page.waitForTimeout(2000)



})


