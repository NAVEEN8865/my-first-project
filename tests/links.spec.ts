import{test,expect}  from "@playwright/test"
test("tesasting the lins",async({page})=>{
await page.goto("https://www.google.com/")



//apporch
let link = page.locator("a")
console.log(await link.count())
await expect(link).toHaveCount(25)







})



test("modern links",async({page})=>{

    await page.goto("https://www.google.com/")

 let modern=  await  page.locator("#SIvCob a").allTextContents()

 console.log(modern)

+


})

test.only("allLinks",async({page})=>{

 await page.goto("https://www.google.com/")

let allLinks = await page.locator("a").allTextContents()

console.log(allLinks)
})










