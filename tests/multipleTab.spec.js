import test from "@playwright/test";

//open new page tab in browser

test(multipletab, async({context})=>{
const page1=await context.newPage();
await page1.goto("https://demo.guru99.com/popup.php")

const[newpage]=await promis.all([
    context.waitForEvent("page"),
    page1.getByRole('link',{name :"click Here"}).click()
])
//intract with new page

await newpage.wiatForLordState();
await newpage.locator("input[name='emailid']").fill("abc@gmail.com");
await newpage.waitforTimeout(2000);
await newpage.close();

//Return back to the orginal page
    await page1.bringToFront();
    await page1.waitForTimeout(2000);
    const title=await page1.title();
    console.log("page 1 title is: "+title);
})